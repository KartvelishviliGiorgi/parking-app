import { ScrollView, View } from "react-native"

import { CarsItem } from "@/components/cars/Item"

const TEST_DATA = [
    {
        id: 1,
        serial_number: 'EF-000-GH',
        title: 'სამსახურის ავტომობილი',
        owner_id_number: 1,
        updated_at: new Date,
        created_at: new Date
    },
    {
        id: 2,
        serial_number: 'AB-000-CD',
        title: 'ჩემი პირადი ავტომობილი',
        owner_id_number: 1,
        updated_at: new Date,
        created_at: new Date
    },
    {
        id: 3,
        serial_number: 'TE-777-ST',
        title: 'სამსახურის ჯართი',
        owner_id_number: 1,
        updated_at: new Date,
        created_at: new Date
    }
]

const Page = () => {
    return (
        <View style={{ flex: 1 }}>

        <ScrollView contentContainerStyle={{ marginHorizontal: 32, marginTop: 32, gap: 32}}>
            <CarsItem item={ TEST_DATA[1] }/>
            <CarsItem item={ TEST_DATA[0] }/>
            {/* <CarsItem item={ TEST_DATA[2] }/> */}
            {/* <CarsItem item={ TEST_DATA[0] }/> */}
            {/* <CarsItem item={ TEST_DATA[0] }/> */}
        </ScrollView>
        </View>
    )
}

export default Page
