"use client";

const Card = ({
  image,
  title,
  description,
  repoLink,
  liveLink,
}) => {
  const isLiveDisabled = !liveLink;
  return (
    <div className="w-[336px] h-[356px] bg-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition flex flex-col overflow-hidden">


      <div className="h-[140px] w-full hover:scale-105 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>


      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-base font-semibold text-gray-900 mb-2">
          {title}
        </h3>

        <p className="text-sm text-gray-600 line-clamp-3 flex-grow">
          {description}
        </p>

        {/* Buttons */}
        <div className="mt-4 flex gap-3">
          <a
            href={repoLink}
            target="_blank"
            className="flex-1 text-center py-2 text-sm rounded-md bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            View Repo
          </a>

          <a
            href={isLiveDisabled ? undefined : liveLink}
            target="_blank"
            onClick={(e) => isLiveDisabled && e.preventDefault()}
            className={`flex-1 text-center py-2 text-sm rounded-md transition
              ${isLiveDisabled
                ? "bg-gray-300 text-gray-500 cursor-not-allowed pointer-events-none"
                : "bg-green-400 text-white hover:bg-green-500"
              }`}
          >
            View Live
          </a>
        </div>
      </div>
    </div>
  );
};

export default Card;
