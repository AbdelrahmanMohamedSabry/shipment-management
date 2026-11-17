import supabase from "./supabase";

export async function fetchCustomerData() {
  const { error, data } = await supabase.from("customersData").select("*");
  if (error) {
    console.error("shipments could no be loaded"); //Prints a message to the browser console.
    throw new Error("shipments could no be loaded"); //Creates and throws an Error object.
  }
  return data;
}

export async function createEditCustomer(newCustomer, id) {
  let query = await supabase.from("customersData");
  // A) create new customer
  if (!id) query = query.insert([newCustomer]);

  // B) Edit a cabin
  if (id) query = query.update([newCustomer]).eq("id", id);
  const { data, error } = await query.select().single(); //  Request the inserted row back.//I expect exactly one row.

  if (error) {
    console.error(error);
    throw new Error("New customer could not be created");
  }

  return data;
}

// export async function fetchCustomerData() {
//   const SHEET_ID = "1t_N-8HtaHHipsk54dJZTAKwAckWeR3WXis2k2iURNqw";
//   const GID = "0"; //tab nunmber1

//   const url =
//     `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq` +
//     `?gid=${GID}`;

//   const response = await fetch(url);
//   const text = await response.text();

//   // Google returns:
//   // google.visualization.Query.setResponse({...})

//   const json = JSON.parse(
//     text.substring(text.indexOf("{"), text.lastIndexOf("}") + 1),
//   );
//   // we convert google sheet data to json[{columnOne: "Customer 1",columnTwo: "Dakahlia" }]
//   const rows = json.table.rows.map(function (row) {
//     return {
//       columnOne: row.c[0]?.v ?? "",
//       columnTwo: row.c[1]?.v ?? "",
//       columnThree: row.c[2]?.v ?? "",
//       columnFour: row.c[3]?.v ?? "",
//       columnFive: row.c[4]?.v ?? "",
//       columnSix: row.c[5]?.v ?? "",
//     };
//   });
// return rows;
// }
export async function deleteCustomer(id) {
  const { data, error } = await supabase
    .from("customersData")
    .delete()
    .eq("id", id);
  if (error) {
    console.error("Delete cabin error:", error);
    throw new Error(error.message);
  }
  return data;
}
