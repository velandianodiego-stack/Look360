import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppBar from '../../components/AppBar';
import { crearProducto } from '../../services/productService';
import { mensajeError } from '../../services/api';
import { useToast } from '../../context/ToastContext';

const vacio = { name: '', description: '', imageUrl: '', category: '', price: '', stock: '', sizes: '' };

export default function ProductForm() {
  const navigate = useNavigate();
  const toast = useToast();
  const [f, setF] = useState(vacio);
  const [errs, setErrs] = useState({});
  const [saving, setSaving] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const guardar = async (e) => {
    e.preventDefault();
    const v = {};
    ['name', 'description', 'category', 'sizes'].forEach((k) => { if (!f[k].trim()) v[k] = 'Campo requerido'; });
    if (!/^https?:\/\/.+/i.test(f.imageUrl.trim())) v.imageUrl = 'Introduce una URL válida';
    const price = Number(f.price);
    if (!f.price || !Number.isFinite(price) || price < 0) v.price = 'Introduce un número válido';
    const stock = Number(f.stock);
    if (f.stock === '' || !Number.isInteger(stock) || stock < 0) v.stock = 'Introduce un número entero';
    const sizes = f.sizes.split(',').map((s) => s.trim()).filter(Boolean);
    if (!sizes.length && !v.sizes) v.sizes = 'Añade al menos una talla';
    setErrs(v);
    if (Object.keys(v).length) return;

    setSaving(true);
    try {
      await crearProducto({ name: f.name.trim(), description: f.description.trim(), price, imageUrl: f.imageUrl.trim(),
        category: f.category.trim(), sizes, stock });
      toast('Producto creado', 'ok');
      navigate('/admin/productos');
    } catch (err) { toast(`No se pudo crear el producto: ${mensajeError(err)}`, 'error'); }
    finally { setSaving(false); }
  };

  const campo = (k, label, props = {}) => (
    <label className="field"><span>{label}</span>
      <input value={f[k]} onChange={set(k)} {...props} />
      {errs[k] && <small className="err">{errs[k]}</small>}</label>
  );

  return (
    <>
      <AppBar title="Añadir producto" back />
      <form className="pad stack" onSubmit={guardar} noValidate>
        {campo('name', 'Nombre *')}
        <label className="field"><span>Descripción *</span>
          <textarea rows={3} value={f.description} onChange={set('description')} />
          {errs.description && <small className="err">{errs.description}</small>}</label>
        {campo('imageUrl', 'URL de imagen *', { type: 'url' })}
        {campo('category', 'Categoría *')}
        {campo('price', 'Precio *', { type: 'number', min: 0, step: 'any', inputMode: 'decimal' })}
        {campo('stock', 'Stock *', { type: 'number', min: 0, step: 1 })}
        {campo('sizes', 'Tallas *', { placeholder: 'Ejemplo: S, M, L' })}
        <button className="btn" disabled={saving}>{saving ? 'Guardando…' : 'Guardar producto'}</button>
      </form>
    </>
  );
}
