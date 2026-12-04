# components/ui/

shadcn **base-nova** stili (`@base-ui/react` primitive'leri) ile üretilen bileşenler:
aspect-ratio, avatar, badge, breadcrumb, button, card, dialog, dropdown-menu, empty, input,
navigation-menu, pagination, separator, sheet, skeleton, tooltip. Yapılandırma: [`components.json`](../../components.json).

```bash
npx shadcn@4.13.1 add <bileşen>
```

## Kurallar

- Bu klasördeki dosyalar **elle düzenlenmez** ve Prettier kapsamı dışındadır. Davranış
  değişikliği gerekiyorsa bileşeni saran yeni bir bileşen `shared/components/` altında yazılır.
- Tema değişiklikleri `app/globals.css` içindeki CSS değişkenlerinde yapılır.
- Radix tabanlı `new-york` stili kullanılmaz; yeni bileşenler base-nova ile eklenir.
