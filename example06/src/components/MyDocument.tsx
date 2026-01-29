import React from "react";
import {
  Image,
  Text,
  View,
  Page,
  Document,
  StyleSheet,
} from "@react-pdf/renderer";

type Product = {
  productId: number | string;
  productName: string;
  price: number;
  quantity: number;
};

type CartData = {
  cartId: number | string;
  email: string;
  totalPrice: number;
  products: Product[];
};

interface MyDocumentProps {
  data: CartData;
}

const styles = StyleSheet.create({
  page: {
    paddingTop: 20,
    paddingLeft: 40,
    lineHeight: 1.5,
    flexDirection: "column",
  },
  spaceBetween: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#E3E3E3",
  },
  titleContainer: {
    flexDirection: "row",
    marginTop: 24,
  },
  logo: {
    width: 300,
  },
  reportTitle: {
    fontSize: 16,
    textAlign: "center",
  },
  addressTitle: {
    fontSize: 15,
    fontWeight: "bold",
  },
  invoice: {
    fontWeight: "bold",
    fontSize: 20,
  },
  invoiceNumber: {
    fontSize: 11,
    fontWeight: "bold",
  },
  address: {
    fontWeight: 400,
    fontSize: 13,
  },
  theader: {
    marginTop: 20,
    fontSize: 10,
    fontWeight: "bold",
    paddingTop: 4,
    paddingLeft: 7,
    flex: 1,
    height: 20,
    backgroundColor: "#DEDEDE",
    borderColor: "whitesmoke",
    borderRightWidth: 1,
    borderBottomWidth: 1,
  },
  theader2: {
    flex: 2,
    borderRightWidth: 0,
    borderBottomWidth: 1,
  },
  tbody: {
    fontSize: 9,
    paddingTop: 4,
    paddingLeft: 7,
    flex: 1,
    borderColor: "whitesmoke",
    borderRightWidth: 1,
    borderBottomWidth: 1,
  },
  total: {
    fontSize: 9,
    paddingTop: 4,
    paddingLeft: 7,
    flex: 1.5,
    borderColor: "whitesmoke",
    borderBottomWidth: 1,
  },
  tbody2: {
    flex: 2,
    borderRightWidth: 1,
  },
});

const MyDocument: React.FC<MyDocumentProps> = ({ data }) => {
  const { email = "", totalPrice = 0, products = [] } = (data as any) || {};

  const InvoiceTitle = () => (
    <View style={styles.titleContainer}>
      <View style={styles.spaceBetween}>
        {/* <Image style={styles.logo} src={logo} /> */}
      </View>
    </View>
  );

  const UserAddress = () => (
    <View style={styles.titleContainer}>
      <View style={styles.spaceBetween}>
        <View style={{ maxWidth: 200 }}>
          <Text style={styles.addressTitle}>
            Email: <Text style={styles.address}>{email}</Text>
          </Text>
          <Text style={styles.addressTitle}>
            Total Price: {" "}
            <Text style={styles.address}>{Number(totalPrice || 0).toFixed(2)}</Text>
          </Text>
        </View>
      </View>
    </View>
  );

  const TableHead = () => (
    <View style={{ width: "100%", flexDirection: "row", marginTop: 10 }}>
      <View style={[styles.theader, styles.theader2]}>
        <Text>Items</Text>
      </View>
      <View style={styles.theader}>
        <Text>Price</Text>
      </View>
      <View style={styles.theader}>
        <Text>Qty</Text>
      </View>
      <View style={styles.theader}>
        <Text>Amount</Text>
      </View>
    </View>
  );

  const TableBody: React.FC<{ products: Product[] }> = ({ products }) => (
    <>
      {products.map((product) => (
        <View
          style={{ width: "100%", flexDirection: "row" }}
          key={product.productId}
        >
          <View style={[styles.tbody, styles.tbody2]}>
            <Text>{product.productName}</Text>
          </View>
          <View style={styles.tbody}>
            <Text>{Number(product.price || 0).toFixed(2)}</Text>
          </View>
          <View style={styles.tbody}>
            <Text>{Number(product.quantity || 0)}</Text>
          </View>
          <View style={styles.tbody}>
            <Text>{Number((Number(product.price || 0) * Number(product.quantity || 0)) || 0).toFixed(2)}</Text>
          </View>
        </View>
      ))}
    </>
  );

  const TableTotal: React.FC<{ totalPrice: number }> = ({ totalPrice }) => (
    <View style={{ width: "100%", flexDirection: "row" }}>
      <View style={styles.total}>
        <Text></Text>
      </View>
      <View style={styles.total}>
        <Text></Text>
      </View>
      <View style={styles.tbody}>
        <Text>Total</Text>
      </View>
      <View style={styles.tbody}>
        <Text>{Number(totalPrice || 0).toFixed(2)}</Text>
      </View>
    </View>
  );

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <InvoiceTitle />
        <UserAddress />
        <TableHead />
        <TableBody products={products} />
        <TableTotal totalPrice={totalPrice} />
      </Page>
    </Document>
  );
};

export default MyDocument;
