'use client';

import { Fragment, useCallback, useEffect, useState } from 'react';
import {
  Container,
  Row,
  Col,
  Card,
  Table,
  Badge,
  Button,
  Form,
  InputGroup,
  Modal,
  Spinner,
  Alert,
  Pagination,
} from 'react-bootstrap';
import { Plus, Search, Edit2, Trash2 } from 'react-feather';
import { formatCurrency } from "@/admin/lib/format";

const EMPTY_FORM = {
  title: '',
  sku: '',
  category: '',
  price: '',
  discountedPrice: '',
  stockStatus: 'instock',
  brand: '',
  image: '/uploads/woocommerce-placeholder.webp',
  shortDescription: '',
  description: '',
};

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [q, setQ] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadCategories = useCallback(async () => {
    const res = await fetch('/api/admin/categories');
    if (res.ok) {
      const json = await res.json();
      setCategories(json.items || []);
    }
  }, []);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: '15',
        q,
        category: categoryFilter,
        stockStatus: stockFilter,
      });
      const res = await fetch(`/api/admin/products?${params.toString()}`);
      if (!res.ok) throw new Error('Failed to load products');
      const json = await res.json();
      setProducts(json.items || []);
      setTotal(json.total || 0);
      setTotalPages(json.totalPages || 1);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [page, q, categoryFilter, stockFilter]);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const openCreateModal = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      category: categories[0]?.title || 'Computer Accessories',
    });
    setShowModal(true);
  };

  const openEditModal = (prod) => {
    setEditingId(prod.id);
    setForm({
      title: prod.title || '',
      sku: prod.sku || '',
      category: prod.category || '',
      price: String(prod.price ?? ''),
      discountedPrice: String(prod.discountedPrice ?? ''),
      stockStatus: prod.stockStatus || 'instock',
      brand: prod.brand || '',
      image: prod.imgs?.thumbnails?.[0] || '/uploads/woocommerce-placeholder.webp',
      shortDescription: prod.shortDescription || '',
      description: prod.description || '',
    });
    setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const url = editingId ? `/api/admin/products/${editingId}` : '/api/admin/products';
      const method = editingId ? 'PATCH' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.error || 'Failed to save product');
      }
      setShowModal(false);
      await loadProducts();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStock = async (prod) => {
    const nextStatus = prod.stockStatus === 'instock' ? 'outofstock' : 'instock';
    const res = await fetch(`/api/admin/products/${prod.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stockStatus: nextStatus }),
    });
    if (res.ok) {
      setProducts((prev) =>
        prev.map((p) => (p.id === prod.id ? { ...p, stockStatus: nextStatus } : p))
      );
    }
  };

  const handleDelete = async (prod) => {
    if (!window.confirm(`Delete "${prod.title}"? This updates the storefront catalog.`)) {
      return;
    }
    const res = await fetch(`/api/admin/products/${prod.id}`, { method: 'DELETE' });
    if (res.ok) {
      await loadProducts();
    }
  };

  return (
    <Fragment>
      <div className="bg-primary pt-10 pb-21"></div>
      <Container fluid className="mt-n22 px-6 pb-8">
        <Row>
          <Col xs={12}>
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
              <div>
                <h3 className="mb-0 text-white">Products & Inventory</h3>
                <p className="text-white-50 mb-0 small">
                  {total} products synced with storefront catalog
                </p>
              </div>
              <Button
                variant="white"
                className="d-flex align-items-center gap-1"
                onClick={openCreateModal}
              >
                <Plus size={16} /> Add Product
              </Button>
            </div>
          </Col>
        </Row>

        <Card>
          <Card.Header className="bg-white py-4">
            <Row className="g-3 align-items-center">
              <Col md={5}>
                <InputGroup>
                  <InputGroup.Text className="bg-white">
                    <Search size={16} />
                  </InputGroup.Text>
                  <Form.Control
                    type="search"
                    placeholder="Search by product title or SKU..."
                    value={q}
                    onChange={(e) => {
                      setQ(e.target.value);
                      setPage(1);
                    }}
                  />
                </InputGroup>
              </Col>
              <Col md={4}>
                <Form.Select
                  value={categoryFilter}
                  onChange={(e) => {
                    setCategoryFilter(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="all">All Categories</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.title}>
                      {c.title} ({c.count})
                    </option>
                  ))}
                </Form.Select>
              </Col>
              <Col md={3}>
                <Form.Select
                  value={stockFilter}
                  onChange={(e) => {
                    setStockFilter(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="all">All Stock Status</option>
                  <option value="instock">In Stock</option>
                  <option value="outofstock">Out of Stock</option>
                </Form.Select>
              </Col>
            </Row>
          </Card.Header>

          {error && (
            <Alert variant="danger" className="m-3">
              {error}
            </Alert>
          )}

          {loading ? (
            <Card.Body className="text-center py-8">
              <Spinner animation="border" variant="primary" />
            </Card.Body>
          ) : (
            <Table responsive hover className="text-nowrap mb-0 align-middle">
              <thead className="table-light">
                <tr>
                  <th>Product</th>
                  <th>SKU</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Sale Price</th>
                  <th>Stock</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-5 text-muted">
                      No products match your filters.
                    </td>
                  </tr>
                ) : (
                  products.map((prod) => (
                    <tr key={prod.id}>
                      <td>
                        <div className="d-flex align-items-center gap-3">
                          <img
                            src={prod.imgs?.thumbnails?.[0] || '/uploads/woocommerce-placeholder.webp'}
                            alt={prod.title}
                            width={42}
                            height={42}
                            className="rounded border object-fit-cover"
                          />
                          <div style={{ maxWidth: 260 }} className="text-truncate">
                            <div className="fw-semibold text-truncate">{prod.title}</div>
                            <small className="text-muted">ID #{prod.id}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <code>{prod.sku || '—'}</code>
                      </td>
                      <td>{prod.category}</td>
                      <td>{formatCurrency(prod.price)}</td>
                      <td className="fw-semibold text-primary">
                        {formatCurrency(prod.discountedPrice || prod.price)}
                      </td>
                      <td>
                        <Badge
                          bg={prod.stockStatus === 'instock' ? 'success' : 'danger'}
                          role="button"
                          title="Click to toggle stock status"
                          onClick={() => handleToggleStock(prod)}
                        >
                          {prod.stockStatus === 'instock' ? 'In Stock' : 'Out of Stock'}
                        </Badge>
                      </td>
                      <td className="text-end">
                        <Button
                          size="sm"
                          variant="outline-secondary"
                          className="me-2"
                          onClick={() => openEditModal(prod)}
                        >
                          <Edit2 size={14} />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline-danger"
                          onClick={() => handleDelete(prod)}
                        >
                          <Trash2 size={14} />
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </Table>
          )}

          {totalPages > 1 && (
            <Card.Footer className="bg-white d-flex justify-content-between align-items-center">
              <small className="text-muted">
                Page {page} of {totalPages} ({total} items)
              </small>
              <Pagination className="mb-0" size="sm">
                <Pagination.Prev
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                />
                <Pagination.Item active>{page}</Pagination.Item>
                <Pagination.Next
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                />
              </Pagination>
            </Card.Footer>
          )}
        </Card>
      </Container>

      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Form onSubmit={handleSave}>
          <Modal.Header closeButton>
            <Modal.Title>{editingId ? 'Edit Product' : 'Add New Product'}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Row className="g-3">
              <Col md={8}>
                <Form.Label>Product Title *</Form.Label>
                <Form.Control
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </Col>
              <Col md={4}>
                <Form.Label>SKU</Form.Label>
                <Form.Control
                  value={form.sku}
                  onChange={(e) => setForm({ ...form, sku: e.target.value })}
                />
              </Col>
              <Col md={6}>
                <Form.Label>Category</Form.Label>
                <Form.Select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.title}>
                      {c.title}
                    </option>
                  ))}
                </Form.Select>
              </Col>
              <Col md={3}>
                <Form.Label>Stock Status</Form.Label>
                <Form.Select
                  value={form.stockStatus}
                  onChange={(e) => setForm({ ...form, stockStatus: e.target.value })}
                >
                  <option value="instock">In Stock</option>
                  <option value="outofstock">Out of Stock</option>
                </Form.Select>
              </Col>
              <Col md={3}>
                <Form.Label>Brand</Form.Label>
                <Form.Control
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                />
              </Col>
              <Col md={4}>
                <Form.Label>Regular Price (KES) *</Form.Label>
                <Form.Control
                  type="number"
                  min="0"
                  required
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
              </Col>
              <Col md={4}>
                <Form.Label>Discounted Price (KES)</Form.Label>
                <Form.Control
                  type="number"
                  min="0"
                  value={form.discountedPrice}
                  onChange={(e) => setForm({ ...form, discountedPrice: e.target.value })}
                />
              </Col>
              <Col md={4}>
                <Form.Label>Image Path / URL</Form.Label>
                <Form.Control
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                />
              </Col>
              <Col xs={12}>
                <Form.Label>Short Description</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={2}
                  value={form.shortDescription}
                  onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                />
              </Col>
              <Col xs={12}>
                <Form.Label>Full Description</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </Col>
            </Row>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={saving}>
              {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Product'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Fragment>
  );
}
