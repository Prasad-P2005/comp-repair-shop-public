import CustomerSearch from "@/app/(rs)/customers/CustomerSearch"
import { getCustomerSearchResults } from "@/lib/queries/getCustomerSearchResult"
import CustomerTable from "@/app/(rs)/customers/CustomerTable"
import { authClient } from "@/lib/auth-client"

export const metadata = {
  title: "CUSTOMERS Search"
}

export default async function Customers({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>
}) {
  const { searchText } = await searchParams

  if (!searchText) return <CustomerSearch />

  const results = await getCustomerSearchResults(searchText)

  return (
    <>
      <CustomerSearch />
      {results.length ? <CustomerTable data={results} /> :
        <p className="mt-4">No Results Found</p>
      }
    </>
  )
}