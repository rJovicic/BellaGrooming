/**
 * Lab only: the extra photographs chosen from the owner's archive (see docs/LAB-ASSET-REPORT.md and
 * scripts/lab-photos.py). Uncut masters; each scene crops with CSS. Unnamed dogs carry no name, so alt text
 * describes what is seen and never says who it is.
 */
import svcCut from "./photos/svc-cut.jpg";
import svcBath from "./photos/svc-bath.jpg";
import svcPaws from "./photos/svc-paws.jpg";
import svcCat from "./photos/svc-cat.jpg";
import aboutHug from "./photos/about-hug.jpg";
import bookingPom from "./photos/booking-pom.jpg";
import salonNeon from "./photos/salon-neon.jpg";
import salonArch from "./photos/salon-arch.jpg";
import salonSofa from "./photos/salon-sofa.jpg";

export const labPhotos = {
  svcCut: { src: svcCut, alt: "Riđi pudl s oblikovanom, uspravnom frizurom nakon šišanja" },
  svcBath: { src: svcBath, alt: "Bijeli samojed čiste, puhaste dlake nakon kupanja i sušenja" },
  svcPaws: { src: svcPaws, alt: "Bijeli kovrčavi pas spušta njegovane šape preko ruba stola" },
  svcCat: { src: svcCat, alt: "Prugasta dugodlaka mačka leži na stolu za njegu" },
  aboutHug: { src: aboutHug, alt: "Melinda se smiješi i drži u naručju riđeg kovrčavog psa" },
  bookingPom: {
    src: bookingPom,
    alt: "Melinda s pomeranskim špicom koji nosi ružičastu leptir-mašnu",
  },
  salonNeon: {
    src: salonNeon,
    alt: "Crni pas sjedi na okretnom stoliću u salonu, iza njega svijetli neonski natpis Bella",
  },
  salonArch: {
    src: salonArch,
    alt: "Bijeli pas na okruglom stolu u salonu, iza njega kameni luk i čelična kada",
  },
  salonSofa: {
    src: salonSofa,
    alt: "Pas s isplaženim jezikom leži u krevetu na zelenoj sofi, iza njega staklena vrata salona s natpisom Bella",
  },
};
