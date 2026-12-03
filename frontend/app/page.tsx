import RoomSearch from "./room-search";

export default function Home() {
  return <RoomSearch useMocks={process.env.USE_MOCKS === "true"} />;
}
