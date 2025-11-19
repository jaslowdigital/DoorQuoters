import { useRoute } from "wouter";
import { LocationPage } from "@/components/LocationPage";
import { locationsBySlug } from "@shared/locations";
import NotFound from "./not-found";

export default function LocationDetail() {
  const [match, params] = useRoute("/pennsylvania/montgomery-county/:location");
  
  if (!match || !params?.location) {
    return <NotFound />;
  }

  // Extract slug from location parameter (remove "-door-quotes" suffix)
  const slug = params.location.replace(/-door-quotes$/, '');

  if (!locationsBySlug[slug]) {
    return <NotFound />;
  }

  const location = locationsBySlug[slug];

  return <LocationPage location={location} />;
}
