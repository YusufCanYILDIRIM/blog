import { NotFoundState } from "@/shared/components/not-found-state";

export default function ProfileNotFound() {
  return (
    <NotFoundState title="Kişi bulunamadı" description="Aradığınız profil görüntülenemiyor." />
  );
}
