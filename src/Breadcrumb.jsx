import { Link } from "react-router-dom";

export default function Breadcrumb() {

  return (
    <div className="bg-white">

      <ul className="flex border p-2 gap-6 text-xl items-center">

        <Link
          to={"home"}
          className="p-4 rounded-md hover:bg-purple-200">
          Home
        </Link>

        <Link
          to={"products"}
          className="p-4 rounded-md hover:bg-purple-200">
          Products
        </Link>

        <Link
          to={"about"}
          className="p-4 rounded-md hover:bg-purple-200">
          About
        </Link>

        <Link
          to={"faq"}
          className="p-4 rounded-md hover:bg-purple-200">
          FAQ
        </Link>

      </ul>

    </div>
  );
}