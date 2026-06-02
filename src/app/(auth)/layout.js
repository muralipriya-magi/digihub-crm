export const metadata = {
  title: "Ragathisri Digihub | Admin Login",
  description: "Admin-only login for the Ragathisri Digihub dashboard.",
};

export default function AuthLayout({ children }) {
  return (
    <div className="app-gradient-bg relative flex min-h-screen w-full items-center justify-center overflow-hidden p-4">
      <div
        className="pointer-events-none fixed left-0 top-0 h-96 w-96 rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, #ec4899, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="pointer-events-none fixed bottom-0 right-0 h-96 w-96 rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, #60a5fa, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="pointer-events-none fixed left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-10"
        style={{
          background: "radial-gradient(circle, #c084fc, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      {children}
    </div>
  );
}
