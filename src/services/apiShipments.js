import supabase from "./supabase";
export async function getShipments() {
  const { data, error } = await supabase
    .from("shipments")
    .select("*")
    .order("state", { ascending: false })
    .order("company", { ascending: false });

  if (error) {
    console.error("shipments could no be loaded"); //Prints a message to the browser console.
    throw new Error("shipments could no be loaded"); //Creates and throws an Error object.
  }

  return data;
}

export async function createEditShipment(newShipmentData, id) {
  let query = await supabase.from("shipments");
  // A) create new cabin
  if (!id) query = query.insert([newShipmentData]);
  // B) Edit a cabin
  if (id) query = query.update(newShipmentData).eq("id", id);
  const { data, error } = await query.select().single(); //  Request the inserted row back.//I expect exactly one row.

  if (error) {
    console.error(error);
    throw new Error("Shipment could not be created");
  }

  return data;
}
export async function deleteShipments(ids) {
  const { data, error } = await supabase
    .from("shipments")
    .delete()
    .in("id", ids);
  if (error) {
    console.error("Delete cabin error:", error);
    throw new Error(error.message);
  }
  return data;
}
