const SectionTitle = ({
  title,
  paragraph,
  width = "570px",
  center,
  mb = "100px",
}: {
  title: string;
  paragraph: string;
  width?: string;
  center?: boolean;
  mb?: string;
}) => {
  return (
    <>
      <div
        className={`w-full ${center ? "mx-auto text-center" : ""}`}
        style={{ maxWidth: width, marginBottom: mb }}
      >
        <h2 className="mb-4 text-[26px] font-bold !leading-tight text-black dark:text-white sm:text-3xl md:text-4xl">
          {title}
        </h2>
        <p
          className="body-text !leading-relaxed md:text-lg [&_a]:text-link"
          dangerouslySetInnerHTML={{ __html: paragraph }}
        />
      </div>
    </>
  );
};

export default SectionTitle;
