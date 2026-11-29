import { createProduct } from "./api";

// TODO : formulaire (labels « Nom » et « Prix », bouton « Ajouter »),
// useMutation({ mutationFn: createProduct, onSuccess: () => queryClient.invalidateQueries(...) })
export function AddProduct() {
  void createProduct;
  return (
    <form>
      <label>
        Nom <input />
      </label>
      <label>
        Prix <input type="number" />
      </label>
      <button type="submit">Ajouter</button>
    </form>
  );
}
