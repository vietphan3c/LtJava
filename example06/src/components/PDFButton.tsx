import React, { useEffect, useState } from 'react';
import { useRecordContext } from 'react-admin';
// We'll dynamically import '@react-pdf/renderer' on click to avoid runtime errors with provider components
import MyDocument from './MyDocument';
import { HiOutlinePrinter } from 'react-icons/hi';

interface CartData {
  [key: string]: any;
}

const PDFButton: React.FC = () => {
  const [data, setData] = useState<CartData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const record: any = useRecordContext();

  useEffect(() => {
    // If we have record from Show context, build data directly to ensure consistency with CartShow
    if (record) {
      try {
        const emailFinal = record?.email ?? record?.user?.email ?? localStorage.getItem('globalEmailCart') ?? '';
        const srcList: any = record?.cartItems ?? record?.items ?? record?.products ?? [];
        const products: any[] = Array.isArray(srcList)
          ? srcList
              .map((it: any) => (it?.product ? { ...it.product, quantity: it.quantity ?? it.product?.quantity } : it))
              .filter((p: any) => Number(p?.quantity || 0) > 0)
              .map((p: any) => ({
                productId: p.productId ?? p.id,
                productName: p.productName ?? p.name,
                price: Number(p.price || 0),
                quantity: Number(p.quantity || 0),
              }))
          : [];
        const computedTotal = products.reduce((sum, pr) => sum + Number(pr.price || 0) * Number(pr.quantity || 0), 0);
        const totalPriceFinal = Number(record?.totalPrice ?? record?.cart?.totalPrice ?? computedTotal);
        setData({ email: emailFinal, totalPrice: totalPriceFinal, products });
        setLoading(false);
        return;
      } catch (err) {
        // fall through to fetch if normalization fails
      }
    }

    const fetchData = async () => {
      const cartId = localStorage.getItem('globalCartId');
      const token = localStorage.getItem('jwt-token');
      const email = localStorage.getItem('globalEmailCart') || undefined;

      if (!cartId) {
        setError(new Error('No cart ID found'));
        setLoading(false);
        return;
      }

      if (!token) {
        setError(new Error('No token found'));
        setLoading(false);
        return;
      }

      try {
        let cart: any | null = null;

        // Try public endpoint if we have email
        if (email) {
          const resPub = await fetch(
            `http://localhost:8080/api/public/users/${encodeURIComponent(email)}/carts/${cartId}`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
              },
            }
          );
          if (resPub.ok) {
            cart = await resPub.json();
          }
        }

        // Fallback: list all carts from admin and find by id
        if (!cart) {
          const resAdmin = await fetch(`http://localhost:8080/api/admin/carts`, {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
          });
          if (!resAdmin.ok) {
            throw new Error('Failed to load carts from admin endpoint');
          }
          const list = await resAdmin.json();
          const found = Array.isArray(list)
            ? list.find((c: any) => {
                const cid = c?.cartId ?? c?.id ?? c?.cart?.cartId;
                return cid === Number(cartId) || String(cid) === String(cartId);
              })
            : null;
          if (!found) {
            throw new Error(`Cart not found with id ${cartId}`);
          }
          cart = found;
        }

        // Normalize to the shape MyDocument expects
        const emailFinal = cart?.email ?? cart?.user?.email ?? localStorage.getItem('globalEmailCart') ?? '';
        const srcList: any = cart?.cartItems ?? cart?.items ?? cart?.products ?? [];
        const products: any[] = Array.isArray(srcList)
          ? srcList
              .map((it: any) => (it?.product ? { ...it.product, quantity: it.quantity ?? it.product?.quantity } : it))
              .filter((p: any) => Number(p?.quantity || 0) > 0)
              .map((p: any) => ({
                productId: p.productId ?? p.id,
                productName: p.productName ?? p.name,
                price: Number(p.price || 0),
                quantity: Number(p.quantity || 0),
              }))
          : [];
        const computedTotal = products.reduce((sum, pr) => sum + Number(pr.price || 0) * Number(pr.quantity || 0), 0);
        const totalPriceFinal = Number(cart?.totalPrice ?? computedTotal);

        setData({ email: emailFinal, totalPrice: totalPriceFinal, products });
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Unknown error'));
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  const styles: { btn: React.CSSProperties; hover: React.CSSProperties } = {
    btn: {
      borderRadius: '3px',
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      padding: '6px 10px',
      fontSize: '12px',
      color: '#ffd700',
      fontWeight: 700,
      cursor: 'pointer',
      userSelect: 'none',
      backgroundColor: 'transparent',
      textDecoration: 'none',
      transition: 'background-color 0.3s, color 0.3s',
    },
    hover: {
      backgroundColor: '#ffd70010',
    },
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.backgroundColor = styles.hover.backgroundColor!;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.backgroundColor = styles.btn.backgroundColor!;
  };

  const onClickGenerate = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    try {
      // dynamic import to avoid provider/component runtime issues
      const mod = await import('@react-pdf/renderer');
      const doc = <MyDocument data={(data as any) ?? ({} as any)} />;
      const blob = await mod.pdf(doc).toBlob();
      const url = URL.createObjectURL(blob);
      window.open(url, '_blank');
    } catch (err) {
      console.error('PDF generate error', err);
      alert('Failed to generate PDF');
    }
  };

  return (
    <a
      href="#"
      style={styles.btn}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClickGenerate}
    >
      <HiOutlinePrinter size={17} />
      <span>PRINT</span>
    </a>
  );
};

export default PDFButton;
