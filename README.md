## note

here i am going to learn prisma with postgresql database
## steps to follow
- create a new postgresql database on prisma cloud
```bash
npx create-db@latest
```

or we can try whatever we want with this command
```bash
npx prisma init --db
```

## important commands
- to create prisma client
```bash
npx prisma generate
```

- to push the schema to database
```bash
npx prisma migrate dev --name init
```

- to open prisma studio
```bash
npx prisma studio
```