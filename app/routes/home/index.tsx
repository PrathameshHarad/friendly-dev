import type { Route } from "../home/+types/index";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Prathamesh Harad Portfolio" },
    { name: "description", content: "Custom website development!" },
  ];
}

export default function Home() {
  return (
    <>
      <h2 className="text-white">Homepagenp</h2>
    </>
  );
}
