type HeaderProps = {
  heading: string;
  title: string;
};

export function Header({ heading, title }: HeaderProps) {
  return (
    <main className="py-[80px]">
      <div className="text-center">
        <h1 className="text-4xl font-bold" style={{ color: "#214842" }}>
          {heading}
        </h1>
        <p className="text-lg pt-2" style={{ color: "#556260" }}>
          {title}
        </p>
      </div>
    </main>
  );
}
