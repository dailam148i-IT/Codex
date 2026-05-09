# API App Template

Tang nay la backend `NestJS`.

## Cau truc de xuat

```text
src/
|- main.ts
|- app.module.ts
`- modules/
   |- auth/
   |- users/
   |- health/
   `- orders/
```

## Nguyen tac

- To chuc theo domain, khong theo technical layer phang
- Controller chi nhan request va tra response
- Service chua business rules
- Prisma/service data access duoc giu nhat quan
- Swagger bat cho moi endpoint public hoac internal quan trong

## Package de xuat

- `@nestjs/common`
- `@nestjs/core`
- `@nestjs/swagger`
- `class-validator` hoac `zod`
- `prisma`
- `@prisma/client`
- `passport`, `jsonwebtoken`
