export default function Header({ heading }) {
  return (
    <>
      <header className="h-20 flex justify-between">
        <h1 className="text-4xl font-bold">{heading}</h1>
      </header>
    </>
  );
}
