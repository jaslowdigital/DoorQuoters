import { useRoute } from "wouter";
import { DoorTypePage } from "@/components/DoorTypePage";
import { doorTypes } from "@shared/doorTypes";
import NotFound from "./not-found";

export default function DoorDetail() {
  const [, params] = useRoute("/doors/:id");
  const doorId = params?.id;

  if (!doorId || !doorTypes[doorId]) {
    return <NotFound />;
  }

  const doorType = doorTypes[doorId];

  return <DoorTypePage doorType={doorType} />;
}
