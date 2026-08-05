import Image from "next/image";

export default function CategoryCard({ item }) {
  return (
    <div className="border border-gray-200 rounded-md p-3 bg-white hover:shadow-md transition cursor-pointer">
      <div className="flex justify-center mb-3">
        <Image
          src={item.image}
          alt={item.title}
          width={48}
          height={48}
          style={{
            width: "55px",
            height: "auto",
          }}
        />
      </div>

      <h4 className="text-[13px] text-center text-gray-700 leading-5">
        {item.title}
      </h4>
    </div>
  );
}
