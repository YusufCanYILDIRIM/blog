import Link from "next/link";
import { ROUTES } from "@/constants/routes";

export default function ProfileNotFound() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold tracking-tight">Kişi bulunamadı</h1>
      <Link href={ROUTES.HOME} className="text-primary inline-block underline underline-offset-4">
        Ana sayfaya dön
      </Link>
    </div>
  );
}
