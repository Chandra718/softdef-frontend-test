type SectionTitleProps = {
  title: string;
};

const SectionTitle = ({
  title,
}: SectionTitleProps) => {
  return (
    <div className="text-center mb-14">
      <h2 className="text-4xl md:text-5xl font-bold text-white">
        {title}
      </h2>
    </div>
  );
};

export default SectionTitle;