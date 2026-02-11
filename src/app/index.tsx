import { Link, useLoaderData } from 'expo-router';
import PocketBase from 'pocketbase';
import { Text, View } from 'react-native';

const pb = new PocketBase('https://shopple.pockethost.io');


export async function loader() {
  // Fetch data from an API, database, or any server-side source
  const response = await pb.collection('inquiries').getFullList({
    sort: '-created',
  });
 return response
}


export default function App() {
 const datas = useLoaderData<typeof loader>();

  return (
    <View>
      <Link href="/about"> hi</Link>
      
      {datas.map(data=>
      <View key={data.id}>
        <Text>
          {data.subject}
        </Text>
      </View>
      )}
    </View>
  );
}