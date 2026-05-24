import Image from "next/image";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center gap-3">
          <Image
            src="/logo-icon.png"
            alt="Yallah Speak"
            width={48}
            height={48}
            className="rounded-xl"
          />
          <h1 className="text-xl font-bold text-foreground">Yallah Speak</h1>
        </div>
        {children}
      </div>
    </div>
  );
}
