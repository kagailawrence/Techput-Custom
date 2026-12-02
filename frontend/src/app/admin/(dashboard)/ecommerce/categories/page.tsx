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
  Modal,
  Spinner,
  Alert,
} from 'react-bootstrap';
import { Plus, Edit2, Trash2 } from 'react-feather';

const EMPTY_FORM = {
  title: '',
  slug: '',
  img: '/uploads/woocommerce-placeholder.webp',
};

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadCategories = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/categories');
      if (!res.ok) throw new Error('Failed to load categories');
      const json = await res.json();
      setCategories(json.items || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowModal(true);
  };

  const openEdit = (cat) => {
    setEditingId(cat.id);
    setForm({
      title: cat.title || '',
      slug: cat.slug || '',
      img: cat.img || '/uploads/woocommerce-placeholder.webp',
    });
    setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const url = editingId ? `/api/admin/categories/${editingId}` : '/api/admin/categories';
      const method = editingId ? 'PATCH' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.error || 'Failed to save category');
      }
      setShowModal(false);
      await loadCategories();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (cat) => {
    if (!window.confirm(`Delete category "${cat.title}"?`)) return;
    const res = await fetch(`/api/admin/categories/${cat.id}`, { method: 'DELETE' });
    if (res.ok) {
      await loadCategories();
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
                <h3 className="mb-0 text-white">Categories Management</h3>
                <p className="text-white-50 mb-0 small">
                  Organize storefront departments and track product distribution
                </p>
              </div>
              <Button
                variant="white"
                className="d-flex align-items-center gap-1"
                onClick={openCreate}
              >
                <Plus size={16} /> Add Category
              </Button>
            </div>
          </Col>
        </Row>

        <Card>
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
                  <th>Category</th>
                  <th>Slug</th>
                  <th>Products</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((cat) => (
                  <tr key={cat.id}>
                    <td>
                      <div className="d-flex align-items-center gap-3">
                        <img
                          src={cat.img || '/uploads/woocommerce-placeholder.webp'}
                          alt={cat.title}
                          width={40}
                          height={40}
                          className="rounded border object-fit-cover"
                        />
                        <div>
                          <div className="fw-semibold">{cat.title}</div>
                          <small className="text-muted">ID #{cat.id}</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <code>{cat.slug}</code>
                    </td>
                    <td>
                      <Badge bg={cat.count > 0 ? 'primary' : 'secondary'}>
                        {cat.count} products
                      </Badge>
                    </td>
                    <td className="text-end">
                      <Button
                        size="sm"
                        variant="outline-secondary"
                        className="me-2"
                        onClick={() => openEdit(cat)}
                      >
                        <Edit2 size={14} />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline-danger"
                        onClick={() => handleDelete(cat)}
                      >
                        <Trash2 size={14} />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card>
      </Container>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Form onSubmit={handleSave}>
          <Modal.Header closeButton>
            <Modal.Title>{editingId ? 'Edit Category' : 'Add Category'}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Category Title *</Form.Label>
              <Form.Control
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Slug (auto-generated if blank)</Form.Label>
              <Form.Control
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
              />
            </Form.Group>
            <Form.Group>
              <Form.Label>Image Path / URL</Form.Label>
              <Form.Control
                value={form.img}
                onChange={(e) => setForm({ ...form, img: e.target.value })}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={saving}>
              {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Category'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Fragment>
  );
}
