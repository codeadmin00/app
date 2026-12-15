export default function InfoBox({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="para3">
      <h2 style={{ fontSize: "14px", margin: "0px" }}>{title}</h2>
      <p style={{ margin: 0, fontSize: "12px", lineHeight: "14px" }}>{children}</p>
    </div>
  );
}
