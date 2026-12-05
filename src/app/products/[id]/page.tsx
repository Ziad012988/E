import ProductDetailsPage from "@/Componats/MyProduct/ProductDetailsPage";

export const revalidate = 1800;
export const generateMetadata = async (props: { params: Promise<{ id: string }> }) => {
  const { id } = await props.params;
  return { title: `Product ${id} | FreshCart` };
};

export default ProductDetailsPage;
