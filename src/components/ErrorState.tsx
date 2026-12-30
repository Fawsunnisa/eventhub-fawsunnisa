interface ErrorStateProps {
  message: string;
}

function ErrorState({ message }: ErrorStateProps) {
  return (
    <div className="error-state">
      <h2>Something went wrong</h2>
      <p>{message}</p>
    </div>
  );
}

export default ErrorState;