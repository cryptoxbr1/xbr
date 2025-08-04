export default function ErrorDisplay({ message }: { message: string }) {
  return (
    <div className="bg-destructive/10 border border-destructive text-destructive-foreground p-4 rounded-lg text-center">
      <p className="font-bold">An Error Occurred</p>
      <p className="text-sm">{message}</p>
    </div>
  );
}
