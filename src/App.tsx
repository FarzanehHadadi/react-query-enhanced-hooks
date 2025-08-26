import { useEnhancedMutation } from './hooks/use-enhanced-mutation';
import { useEnhancedQuery } from './hooks/use-enhanced-query';
import { userArraySchema } from './schemas/user-schema';
import type { ApiResponse } from './types/api-types';
import { type CreateUserDto } from './types/create-user-dto';
import type { User } from './types/user-type';

function App() {
  const { data, error, isLoading } = useEnhancedQuery<User[]>({
    url: '/api/users',
    validationSchema: userArraySchema,
  });
  const mutation = useEnhancedMutation<CreateUserDto, User>({
    url: '/api/users',
    method: 'POST',
    invalidateQueries: ['/api/users'],
    onSuccess: (result: ApiResponse<User>) =>
      console.log('User created:', result),
  });
  return (
    <>
      <p>Sample project for showing useEnhancedQuery and useEnhancedMutation</p>
      {isLoading && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}
      {data && (
        <ul>
          {data.data.map((user, index) => (
            <li key={index}>
              {user.name} - {user.age}
            </li>
          ))}
        </ul>
      )}
      <button
        onClick={() =>
          mutation.mutate({
            name: 'John Doe',
            age: 30,
          })
        }
      >
        Create User
      </button>
    </>
  );
}

export default App;
