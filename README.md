# ⚡ React Query Enhanced Hooks

A lightweight toolkit that extends **React Query** with production-ready hooks for cleaner, more maintainable code.  
This package includes:

- ✅ `useEnhancedQuery` – a smarter `useQuery` with schema validation and retry handling
- ✅ `useMutationEnhanced` – an improved `useMutation` with success/error handling and query invalidation

---

## 🚀 Why use this?

In large-scale applications, you often need to:

- Validate API responses (e.g., with Yup)
- Prevent retries on validation errors
- Standardize success/error handling
- Show success modals or notifications
- Invalidate queries automatically after mutations

Instead of repeating this logic everywhere, these hooks **abstract it into reusable utilities**.

---

## 📦 Installation

```bash
# clone repo
git clone https://github.com/FarzanehHadadi/react-query-enhanced-hooks.git

# move into project
cd react-query-enhanced-hooks

# install deps
npm install
```

## 🔹 Usage

### 1. `useEnhancedQuery`

```tsx
import { useEnhancedQuery } from 'use-enhanced-query';
import { userArraySchema } from './validation';

const { data, error, isLoading } = useEnhancedQuery<User[]>({
  url: '/api/users',
  validationSchema: userArraySchema,
});
```

✨ Features:

- Validates API response with Yup
- Skips retries on validation errors
- Flexible query keys with `url`, `method`, `params`, `body`, `keys`

---

### 2. `useMutationEnhanced`

```tsx
import { useEnhancedMutation } from 'use-enhanced-mutation';

const mutation = useEnhancedMutation<CreateUserDto, User>({
  url: '/api/users',
  invalidateQueries: ['/api/users'],
  onSuccess: (result) => console.log('User created:', result),
});
```

✨ Features:

- Centralized success handling (modals, callbacks)
- Automatic query invalidation
- Unified error handling

---

## 📂 Project Structure

```
react-query-enhanced-hooks/
 ├─ src/
 │   ├─ hooks/
 │   │   ├─ use-enhanced-query.ts
 │   │   └─ use-enhanced-mutation.ts
 │   ├─ providers/
 │   │   ├─ query-client.ts
 │   │   └─ query-client.ts
 │   │
 │   ├─ utils/
 │   │   ├─ handle-success.ts
 │   │   └─ handle-error.ts
 │   ├─ service/
 │   │   └─ api-request.ts
 │   ├─ schemas/
 │   │   └─ user-schema.ts
 │   └─ types/
 │       ├─ api-types.ts
 │       ├─ enhanced-query-types.ts
 │       ├─ create-user-dto.ts
 │       ├─ user-type.ts
 │       └─ api-response-type.d.ts
 ├─ README.md
 └─ package.json
```

---

## 🛠 Tech Stack

- [React Query](https://tanstack.com/query/latest)
- [TypeScript](https://www.typescriptlang.org/)
- [Yup](https://github.com/jquense/yup) (for validation)

---

## 🤝 Contributing

Pull requests are welcome! If you find a bug or want to add a new feature, open an issue first.

---

## 📄 License

MIT © 2025 [Farzaneh Hadadi](https://github.com/FarzanehHadadi/react-query-enhanced-hooks.git)
