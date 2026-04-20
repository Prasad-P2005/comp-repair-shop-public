import Form from 'next/form'
import { Input } from '@/components/ui/input'
import SearchButton from '@/components/SearchButton'


export default async function CustomerSearch(
) {
  return (
    <Form
      action={"/customers"}
      className='flex gap-2 items-center'
    >
      <Input
        name='searchText'
        type='text'
        placeholder='Search Customer'
        className='w-full'
        autoFocus
      />
      <SearchButton />
    </Form>
  )
}