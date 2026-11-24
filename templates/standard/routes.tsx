"use client";

import dynamic from "next/dynamic";

import { ModuleGuard, RoleGuard } from "@/features/tenancy/guards";
import { useInstituteHref } from "@/features/tenancy/provider";

const BlogList = dynamic(() => import("@/modules/content/public").then((m) => m.BlogList));
const BlogDetail = dynamic(() => import("@/modules/content/public").then((m) => m.BlogDetail));
const ContentAdmin = dynamic(() => import("@/modules/content/admin").then((m) => m.ContentAdmin));
const ProductCatalog = dynamic(() => import("@/modules/shop/public").then((m) => m.ProductCatalog));
const ProductDetail = dynamic(() => import("@/modules/shop/public").then((m) => m.ProductDetail));
const CartPage = dynamic(() => import("@/modules/shop/public").then((m) => m.CartPage));
const MyOrders = dynamic(() => import("@/modules/shop/public").then((m) => m.MyOrders));
const ShopAdmin = dynamic(() => import("@/modules/shop/admin").then((m) => m.ShopAdmin));
const CourseCatalog = dynamic(() => import("@/modules/lms/public").then((m) => m.CourseCatalog));
const CourseDetail = dynamic(() => import("@/modules/lms/public").then((m) => m.CourseDetail));
const MyCourses = dynamic(() => import("@/modules/lms/public").then((m) => m.MyCourses));
const CourseAdmin = dynamic(() => import("@/modules/lms/admin").then((m) => m.CourseAdmin));
const FormList = dynamic(() => import("@/modules/forms/public").then((m) => m.FormList));
const FormFill = dynamic(() => import("@/modules/forms/public").then((m) => m.FormFill));
const FormsAdmin = dynamic(() => import("@/modules/forms/admin").then((m) => m.FormsAdmin));
const ProviderDirectory = dynamic(() => import("@/modules/booking/public").then((m) => m.ProviderDirectory));
const ProviderDetail = dynamic(() => import("@/modules/booking/public").then((m) => m.ProviderDetail));
const MyAppointments = dynamic(() => import("@/modules/booking/public").then((m) => m.MyAppointments));
const ProviderAgenda = dynamic(() => import("@/modules/booking/provider").then((m) => m.ProviderAgenda));
const LeaveRequests = dynamic(() => import("@/modules/booking/provider").then((m) => m.LeaveRequests));
const MyReviews = dynamic(() => import("@/modules/booking/provider").then((m) => m.MyReviews));
const AppointmentsAdmin = dynamic(() => import("@/modules/booking/admin").then((m) => m.AppointmentsAdmin));
const ScheduleAdmin = dynamic(() => import("@/modules/booking/admin").then((m) => m.ScheduleAdmin));
const LeaveAdmin = dynamic(() => import("@/modules/booking/admin").then((m) => m.LeaveAdmin));
const ReviewForm = dynamic(() => import("@/modules/reviews/public").then((m) => m.ReviewForm));
const ReviewModeration = dynamic(() => import("@/modules/reviews/admin").then((m) => m.ReviewModeration));

function Member({ slug, children }: { slug: string; children: React.ReactNode }) {
  const href = useInstituteHref();
  return (
    <RoleGuard institute={slug} roles={["member", "staff", "admin"]} loginNext={href("/appointments")} deny={<p className="mt-8 text-sm">عضویت لازم است.</p>}>
      {children}
    </RoleGuard>
  );
}

function Staff({ slug, children }: { slug: string; children: React.ReactNode }) {
  const href = useInstituteHref();
  return (
    <RoleGuard institute={slug} roles={["staff", "admin"]} loginNext={href("/provider/agenda")} deny={<p className="mt-8 text-sm">این بخش برای ارائه‌دهنده است.</p>}>
      {children}
    </RoleGuard>
  );
}

function Admin({ slug, children }: { slug: string; children: React.ReactNode }) {
  const href = useInstituteHref();
  return (
    <RoleGuard institute={slug} roles={["admin"]} loginNext={href("/admin/content")} deny={<p className="mt-8 text-sm">فقط مدیر مرکز.</p>}>
      {children}
    </RoleGuard>
  );
}

export default function StandardRoutes({ path, slug }: { path: string; slug: string }) {
  const href = useInstituteHref();
  const parts = path.split("/").filter(Boolean);
  const [first, second, third] = parts;
  let screen: React.ReactNode = <p className="mt-8 text-sm opacity-70">{path || "خانه"}</p>;
  if (!first) screen = <p className="mt-8 text-sm">یک بخش را از فهرست بالا انتخاب کنید.</p>;
  else if (first === "blog" && !second) screen = <ModuleGuard module="content"><BlogList /></ModuleGuard>;
  else if (first === "blog" && second) screen = <ModuleGuard module="content"><BlogDetail slug={second} /></ModuleGuard>;
  else if (first === "shop" && !second) screen = <ModuleGuard module="shop"><ProductCatalog /></ModuleGuard>;
  else if (first === "shop" && second) screen = <ModuleGuard module="shop"><ProductDetail slug={second} /></ModuleGuard>;
  else if (first === "cart") screen = <ModuleGuard module="shop"><RoleGuard institute={slug} roles={["member"]} loginNext={href("/cart")} deny={<p className="mt-8 text-sm">عضویت لازم است.</p>}><CartPage /></RoleGuard></ModuleGuard>;
  else if (first === "orders") screen = <ModuleGuard module="shop"><RoleGuard institute={slug} roles={["member"]} loginNext={href("/orders")} deny={<p className="mt-8 text-sm">عضویت لازم است.</p>}><MyOrders /></RoleGuard></ModuleGuard>;
  else if (first === "courses" && !second) screen = <ModuleGuard module="lms"><CourseCatalog /></ModuleGuard>;
  else if (first === "courses" && second) screen = <ModuleGuard module="lms"><CourseDetail slug={second} /></ModuleGuard>;
  else if (first === "my-courses") screen = <ModuleGuard module="lms"><RoleGuard institute={slug} roles={["member"]} loginNext={href("/my-courses")} deny={<p className="mt-8 text-sm">عضویت لازم است.</p>}><MyCourses /></RoleGuard></ModuleGuard>;
  else if (first === "forms" && !second) screen = <ModuleGuard module="forms"><FormList /></ModuleGuard>;
  else if (first === "forms" && second) screen = <ModuleGuard module="forms"><Member slug={slug}><FormFill slug={second} /></Member></ModuleGuard>;
  else if (first === "book" && !second) screen = <ModuleGuard module="booking"><ProviderDirectory /></ModuleGuard>;
  else if (first === "book" && second) screen = <ModuleGuard module="booking"><ProviderDetail providerId={Number(second)} /></ModuleGuard>;
  else if (first === "appointments") screen = <ModuleGuard module="booking"><Member slug={slug}><MyAppointments /></Member></ModuleGuard>;
  else if (first === "reviews") screen = <ModuleGuard module="reviews"><ReviewForm /></ModuleGuard>;
  else if (first === "provider" && second === "agenda") screen = <ModuleGuard module="booking"><Staff slug={slug}><ProviderAgenda /></Staff></ModuleGuard>;
  else if (first === "provider" && second === "leave") screen = <ModuleGuard module="booking"><Staff slug={slug}><LeaveRequests /></Staff></ModuleGuard>;
  else if (first === "provider" && second === "reviews") screen = <ModuleGuard module="booking"><Staff slug={slug}><MyReviews /></Staff></ModuleGuard>;
  else if (first === "admin" && second === "content") screen = <Admin slug={slug}><ModuleGuard module="content"><ContentAdmin /></ModuleGuard></Admin>;
  else if (first === "admin" && second === "shop") screen = <Admin slug={slug}><ModuleGuard module="shop"><ShopAdmin /></ModuleGuard></Admin>;
  else if (first === "admin" && second === "lms") screen = <Admin slug={slug}><ModuleGuard module="lms"><CourseAdmin /></ModuleGuard></Admin>;
  else if (first === "admin" && second === "forms") screen = <Admin slug={slug}><ModuleGuard module="forms"><FormsAdmin /></ModuleGuard></Admin>;
  else if (first === "admin" && second === "booking" && third === "schedule") screen = <Admin slug={slug}><ModuleGuard module="booking"><ScheduleAdmin /></ModuleGuard></Admin>;
  else if (first === "admin" && second === "booking" && third === "leave") screen = <Admin slug={slug}><ModuleGuard module="booking"><LeaveAdmin /></ModuleGuard></Admin>;
  else if (first === "admin" && second === "booking") screen = <Admin slug={slug}><ModuleGuard module="booking"><AppointmentsAdmin /></ModuleGuard></Admin>;
  else if (first === "admin" && second === "reviews") screen = <Admin slug={slug}><ModuleGuard module="reviews"><ReviewModeration /></ModuleGuard></Admin>;
  return <>{screen}</>;
}
