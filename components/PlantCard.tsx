type PlantCardProps = {
  title: string;
  price: string;
  image: string;
};

const PlantCard = ({
  title,
  price,
  image,
}: PlantCardProps) => {
  return (
    <div className="bg-[#1b1b1b] rounded-[40px] p-6 text-white hover:scale-105 transition duration-300">

      <div className="flex justify-center">
        <img
          src={image}
          alt={title}
          className="w-[220px] h-[220px] object-contain"
        />
      </div>

      <div className="mt-6">
        <h3 className="text-2xl font-semibold">
          {title}
        </h3>

        <p className="text-gray-400 mt-2">
          Stylish indoor plant for your home
        </p>

        <div className="mt-5 flex items-center justify-between">

          <span className="text-2xl font-bold">
            {price}
          </span>

          <button className="border border-white px-5 py-2 rounded-xl hover:bg-white hover:text-black transition">
            Buy
          </button>

        </div>
      </div>

    </div>
  );
};

export default PlantCard;