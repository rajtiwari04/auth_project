export default async function UserProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-gray-100">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">Profile Page</h1>
      <p className="text-xl text-gray-800">User ID: {id}</p>
    </div>
  );
}
