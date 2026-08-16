import { Product, Sector, Service, Project, Review, FAQ, InspectionRequest, MaintenanceRequest, VisitBooking } from "@/types";
import { products, sectors, services, projects, reviews, faqs, siteSettings } from "@/data/mock";

// Products API
export async function getProducts(category?: string, sector?: string): Promise<Product[]> {
  let result = [...products];
  if (category) result = result.filter((p) => p.category === category);
  if (sector) result = result.filter((p) => p.sector === sector);
  return result.filter((p) => p.isActive);
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return products.find((p) => p.slug === slug && p.isActive);
}

export async function searchProducts(query: string): Promise<Product[]> {
  const lower = query.toLowerCase();
  return products.filter(
    (p) =>
      p.isActive &&
      (p.name.toLowerCase().includes(lower) ||
        p.description.toLowerCase().includes(lower) ||
        p.category.toLowerCase().includes(lower))
  );
}

// Sectors API
export async function getSectors(): Promise<Sector[]> {
  return sectors.filter((s) => s.isActive);
}

export async function getSectorBySlug(slug: string): Promise<Sector | undefined> {
  return sectors.find((s) => s.slug === slug && s.isActive);
}

// Services API
export async function getServices(): Promise<Service[]> {
  return services.filter((s) => s.isActive);
}

export async function getServiceBySlug(slug: string): Promise<Service | undefined> {
  return services.find((s) => s.slug === slug && s.isActive);
}

// Projects API
export async function getProjects(type?: string): Promise<Project[]> {
  let result = [...projects];
  if (type) result = result.filter((p) => p.type === type);
  return result.filter((p) => p.isActive);
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  return projects.find((p) => p.slug === slug && p.isActive);
}

// Reviews API
export async function getReviews(): Promise<Review[]> {
  return reviews.filter((r) => r.isActive);
}

// FAQ API
export async function getFAQs(): Promise<FAQ[]> {
  return faqs.filter((f) => f.isActive).sort((a, b) => a.order - b.order);
}

// Settings API
export async function getSiteSettings() {
  return siteSettings;
}

// Form Submissions (Mock)
export async function submitInspectionRequest(data: Omit<InspectionRequest, "id" | "status" | "createdAt">): Promise<{ success: boolean; message: string }> {
  console.log("Inspection Request:", data);
  return { success: true, message: "تم إرسال طلب المعاينة بنجاح. هنتواصل معاك قريب." };
}

export async function submitMaintenanceRequest(data: Omit<MaintenanceRequest, "id" | "status" | "createdAt">): Promise<{ success: boolean; message: string }> {
  console.log("Maintenance Request:", data);
  return { success: true, message: "تم إرسال طلب الصيانة بنجاح. هنتواصل معاك قريب." };
}

export async function submitVisitBooking(data: Omit<VisitBooking, "id" | "status" | "createdAt">): Promise<{ success: boolean; message: string }> {
  console.log("Visit Booking:", data);
  return { success: true, message: "تم حجز الزيارة بنجاح. هنتواصل معاك لتأكيد الموعد." };
}

export async function submitContactForm(data: { name: string; phone: string; email?: string; message: string }): Promise<{ success: boolean; message: string }> {
  console.log("Contact Form:", data);
  return { success: true, message: "تم إرسال رسالتك بنجاح. هنرد عليك في أقرب وقت." };
}
