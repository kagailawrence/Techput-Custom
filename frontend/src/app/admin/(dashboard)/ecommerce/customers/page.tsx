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
} from 'react-bootstrap';
import { Plus, Search } from 'react-feather';
import { formatCurrency, formatDate } from "@/admin/lib/format";

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  city: 'Nairobi',
  address: '',
  segment: 'New',
};

export default function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadCustomers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams({ q });
      const res = await fetch(`/api/admin/customers?${params.toString()}`);
      if (!res.ok) throw new Error('Failed to load customers');
      const json = await res.json();
      setCustomers(json.items || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [q]);

  useEffect(() => {
    loadCustomers();
  }, [loadCustomers]);

  const handleCreate = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/admin/customers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Failed to add customer');
      setShowModal(false);
      setForm(EMPTY_FORM);
      await loadCustomers();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const segmentColor = (seg) => {
    if (seg === 'VIP') return 'primary';
    if (seg === 'Returning') return 'success';
    return 'info';
  };

  return (
    <Fragment>
      <div className="bg-primary pt-10 pb-21"></div>
      <Container fluid className="mt-n22 px-6 pb-8">
        <Row>
          <Col xs={12}>
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
              <div>
                <h3 className="mb-0 text-white">Customers</h3>
                <p className="text-white-50 mb-0 small">
                  Customer directory, order counts, and lifetime spend
                </p>
              </div>
              <Button
                variant="white"
                className="d-flex align-items-center gap-1"
                onClick={() => setShowModal(true)}
              >
                <Plus size={16} /> Add Customer
              </Button>
            </div>
          </Col>
        </Row>

        <Card>
          <Card.Header className="bg-white py-4">
            <Row>
              <Col md={6}>
                <InputGroup>
                  <InputGroup.Text className="bg-white">
                    <Search size={16} />
                  </InputGroup.Text>
                  <Form.Control
                    type="search"
                    placeholder="Search by name, email, phone, or city..."
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                  />
                </InputGroup>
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
                  <th>Customer</th>
                  <th>Contact</th>
                  <th>City</th>
                  <th>Segment</th>
                  <th>Orders</th>
                  <th>Total Spent</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <div className="fw-semibold">{c.name}</div>
                      <small className="text-muted">{c.id}</small>
                    </td>
                    <td>
                      <div>{c.phone}</div>
                      <small className="text-muted">{c.email}</small>
                    </td>
                    <td>{c.city}</td>
                    <td>
                      <Badge bg={segmentColor(c.segment)}>{c.segment}</Badge>
                    </td>
                    <td>{c.ordersCount || 0}</td>
                    <td className="fw-semibold">{formatCurrency(c.totalSpent || 0)}</td>
                    <td>{formatDate(c.joinedAt)}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card>
      </Container>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Form onSubmit={handleCreate}>
          <Modal.Header closeButton>
            <Modal.Title>Add Customer</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Full Name *</Form.Label>
              <Form.Control
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </Form.Group>
            <Row className="g-3 mb-3">
              <Col md={6}>
                <Form.Label>Phone</Form.Label>
                <Form.Control
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </Col>
              <Col md={6}>
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </Col>
            </Row>
            <Row className="g-3 mb-3">
              <Col md={6}>
                <Form.Label>City</Form.Label>
                <Form.Control
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
              </Col>
              <Col md={6}>
                <Form.Label>Segment</Form.Label>
                <Form.Select
                  value={form.segment}
                  onChange={(e) => setForm({ ...form, segment: e.target.value })}
                >
                  <option value="New">New</option>
                  <option value="Returning">Returning</option>
                  <option value="VIP">VIP</option>
                </Form.Select>
              </Col>
            </Row>
            <Form.Group>
              <Form.Label>Delivery Address</Form.Label>
              <Form.Control
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={saving}>
              {saving ? 'Saving...' : 'Add Customer'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Fragment>
  );
}
