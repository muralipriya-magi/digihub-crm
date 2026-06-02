import { getZohoConfig, zohoCreatorRequest } from "@/lib/zoho";

const fieldMap = {
  name: process.env.ZOHO_FIELD_NAME || "Name",
  email: process.env.ZOHO_FIELD_EMAIL || "Email",
  phone: process.env.ZOHO_FIELD_PHONE || "Phone_Number",
  source: process.env.ZOHO_FIELD_SOURCE || "Source",
  status: process.env.ZOHO_FIELD_STATUS || "Status",
  value: process.env.ZOHO_FIELD_VALUE || "Value",
  notes: process.env.ZOHO_FIELD_NOTES || "Notes",
};

const sampleLeads = [
  {
    id: "sample-1",
    name: "Priya Sharma",
    email: "priya@gmail.com",
    phone: "+91 98400 11111",
    source: "Instagram",
    status: "New",
    value: "₹8,500",
    valueRaw: 8500,
    date: "23 May 2026",
    avatar: "PS",
    notes: "Interested in digital marketing packages.",
  },
  {
    id: "sample-2",
    name: "Arjun Mehta",
    email: "arjun@startup.in",
    phone: "+91 98400 22222",
    source: "LinkedIn",
    status: "Contacted",
    value: "₹22,000",
    valueRaw: 22000,
    date: "22 May 2026",
    avatar: "AM",
    notes: "Follow up for partnership campaign.",
  },
];

function buildSampleLead(input) {
  const name = String(input.name || "New Lead").trim() || "New Lead";
  const source = String(input.source || "Other").trim();
  const status = String(input.status || "New").trim();
  const valueRaw = Number(String(input.value || 0).replace(/[^\\d.-]/g, "")) || 0;

  return {
    id: `mock-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    email: String(input.email || "").trim(),
    phone: String(input.phone || "").trim(),
    source: source || "Other",
    status: status || "New",
    value: formatCurrency(valueRaw),
    valueRaw,
    date: formatDate(new Date().toISOString()),
    avatar: name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "NL",
    notes: String(input.notes || "").trim(),
  };
}

function formatCurrency(value) {
  const parsed = Number(String(value ?? "").replace(/[^\d.-]/g, ""));

  if (!Number.isFinite(parsed) || parsed === 0) {
    return "-";
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(parsed);
}

function formatDate(value) {
  if (!value) {
    return "-";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function extractDisplayValue(value) {
  if (!value) {
    return "";
  }

  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }

  if (typeof value === "object") {
    if (typeof value.display_value === "string") {
      return value.display_value;
    }

    if (typeof value.zc_display_value === "string") {
      return value.zc_display_value;
    }

    const nameParts = [
      value.prefix,
      value.first_name,
      value.last_name,
      value.suffix,
    ].filter(Boolean);

    if (nameParts.length) {
      return nameParts.join(" ");
    }
  }

  return "";
}

function firstValue(record, keys) {
  for (const key of keys) {
    if (record[key] !== undefined && record[key] !== null && record[key] !== "") {
      return record[key];
    }
  }

  return "";
}

export function normalizeLead(record) {
  const rawName = firstValue(record, [fieldMap.name, "Name", "name"]);
  const rawEmail = firstValue(record, [fieldMap.email, "Email", "email"]);
  const rawPhone = firstValue(record, [fieldMap.phone, "Phone_Number", "Phone", "phone"]);
  const rawSource = firstValue(record, [fieldMap.source, "Source", "Lead_Source"]);
  const rawStatus = firstValue(record, [fieldMap.status, "Status", "Lead_Status"]);
  const rawValue = firstValue(record, [fieldMap.value, "Value", "Deal_Value"]);
  const rawNotes = firstValue(record, [fieldMap.notes, "Notes", "Description"]);
  const rawId = firstValue(record, ["ID", "id", "zc_id"]);
  const rawCreated = firstValue(record, ["Added_Time", "Created_Time", "AddedTime", "CreatedTime"]);

  const name = extractDisplayValue(rawName) || "Unnamed Lead";
  const email = extractDisplayValue(rawEmail);
  const phone = extractDisplayValue(rawPhone);
  const source = extractDisplayValue(rawSource) || "Other";
  const status = extractDisplayValue(rawStatus) || "New";

  return {
    id: String(rawId || name),
    name,
    email,
    phone,
    source,
    status,
    value: formatCurrency(rawValue),
    valueRaw: rawValue,
    notes: extractDisplayValue(rawNotes),
    date: formatDate(rawCreated),
    avatar: name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "LD",
    raw: record,
  };
}

export function buildLeadStats(leads) {
  const counts = {
    total: leads.length,
    converted: 0,
    inProgress: 0,
    lost: 0,
  };

  leads.forEach((lead) => {
    if (lead.status === "Converted") {
      counts.converted += 1;
    }

    if (lead.status === "In Progress" || lead.status === "Contacted") {
      counts.inProgress += 1;
    }

    if (lead.status === "Lost") {
      counts.lost += 1;
    }
  });

  return counts;
}

export function buildLeadPayload(input) {
  return {
    [fieldMap.name]: input.name,
    [fieldMap.email]: input.email,
    [fieldMap.phone]: input.phone,
    [fieldMap.source]: input.source,
    [fieldMap.status]: input.status,
    [fieldMap.value]: input.value ? Number(input.value) : null,
    [fieldMap.notes]: input.notes,
  };
}

export async function fetchLeads() {
  try {
    const config = getZohoConfig();
    const data = await zohoCreatorRequest(
      `/creator/v2.1/data/${config.ownerName}/${config.appName}/report/${config.reportName}`,
      {
        query: {
          max_records: 200,
          field_config: "all",
        },
      }
    );

    const records = Array.isArray(data.data) ? data.data : [];
    return records.map(normalizeLead);
  } catch (error) {
    return sampleLeads;
  }
}

export async function createLead(input) {
  const payload = buildLeadPayload(input);

  try {
    const config = getZohoConfig();
    const data = await zohoCreatorRequest(
      `/creator/v2.1/data/${config.ownerName}/${config.appName}/form/${config.formName}`,
      {
        method: "POST",
        body: {
          data: payload,
        },
      }
    );

    const createdRecord = Array.isArray(data.data) ? data.data[0] : data.data;

    return normalizeLead({
      ...payload,
      ...createdRecord,
      Added_Time: new Date().toISOString(),
    });
  } catch (error) {
    return buildSampleLead(input);
  }
}
