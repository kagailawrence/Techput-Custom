'use client';

import { Fragment, useEffect, useState } from 'react';
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Spinner,
  Alert,
} from 'react-bootstrap';
import { Save } from 'react-feather';

export default function StoreSettingsPage() {
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/admin/settings')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load store settings');
        return res.json();
      })
      .then((json) => {
        setForm(json);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg('');
    setError('');
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Failed to update settings');
      const updated = await res.json();
      setForm(updated);
      setSavedMsg('Store settings saved to store-meta.json.');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Fragment>
      <div className="bg-primary pt-10 pb-21"></div>
      <Container fluid className="mt-n22 px-6 pb-8">
        <Row>
          <Col xs={12}>
            <div className="mb-4">
              <h3 className="mb-0 text-white">Store Settings</h3>
              <p className="text-white-50 mb-0 small">
                Configure store identity, currency, shipping, and WhatsApp ordering
              </p>
            </div>
          </Col>
        </Row>

        {loading ? (
          <Card>
            <Card.Body className="text-center py-8">
              <Spinner animation="border" variant="primary" />
            </Card.Body>
          </Card>
        ) : (
          <Form onSubmit={handleSave}>
            {savedMsg && <Alert variant="success">{savedMsg}</Alert>}
            {error && <Alert variant="danger">{error}</Alert>}

            <Row className="g-4">
              <Col lg={7}>
                <Card>
                  <Card.Header className="bg-white py-4">
                    <h4 className="mb-0">General Store Information</h4>
                  </Card.Header>
                  <Card.Body>
                    <Form.Group className="mb-3">
                      <Form.Label>Store Name</Form.Label>
                      <Form.Control
                        value={form.name || ''}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label>Description</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={2}
                        value={form.description || ''}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                      />
                    </Form.Group>
                    <Row className="g-3 mb-3">
                      <Col md={4}>
                        <Form.Label>Currency</Form.Label>
                        <Form.Select
                          value={form.currency || 'KES'}
                          onChange={(e) => setForm({ ...form, currency: e.target.value })}
                        >
                          <option value="KES">KES (Kenyan Shilling)</option>
                          <option value="USD">USD</option>
                        </Form.Select>
                      </Col>
                      <Col md={4}>
                        <Form.Label>Support Email</Form.Label>
                        <Form.Control
                          type="email"
                          value={form.supportEmail || ''}
                          onChange={(e) => setForm({ ...form, supportEmail: e.target.value })}
                        />
                      </Col>
                      <Col md={4}>
                        <Form.Label>Support Phone</Form.Label>
                        <Form.Control
                          value={form.supportPhone || ''}
                          onChange={(e) => setForm({ ...form, supportPhone: e.target.value })}
                        />
                      </Col>
                    </Row>
                    <Form.Group>
                      <Form.Label>Store Address</Form.Label>
                      <Form.Control
                        value={form.address || ''}
                        onChange={(e) => setForm({ ...form, address: e.target.value })}
                      />
                    </Form.Group>
                  </Card.Body>
                </Card>
              </Col>

              <Col lg={5}>
                <Card className="mb-4">
                  <Card.Header className="bg-white py-4">
                    <h4 className="mb-0">WhatsApp & Checkout</h4>
                  </Card.Header>
                  <Card.Body>
                    <Form.Group className="mb-3">
                      <Form.Label>WhatsApp Order Number (without +)</Form.Label>
                      <Form.Control
                        value={form.whatsappNumber || ''}
                        onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                      />
                    </Form.Group>
                    <Form.Check
                      type="switch"
                      id="whatsapp-checkout"
                      label="Enable WhatsApp Direct Checkout"
                      checked={Boolean(form.whatsappCheckoutEnabled)}
                      onChange={(e) =>
                        setForm({ ...form, whatsappCheckoutEnabled: e.target.checked })
                      }
                      className="mb-2"
                    />
                    <Form.Check
                      type="switch"
                      id="order-notifications"
                      label="Enable Admin Order Notifications"
                      checked={Boolean(form.orderNotifications)}
                      onChange={(e) =>
                        setForm({ ...form, orderNotifications: e.target.checked })
                      }
                    />
                  </Card.Body>
                </Card>

                <Card>
                  <Card.Header className="bg-white py-4">
                    <h4 className="mb-0">Shipping & Tax</h4>
                  </Card.Header>
                  <Card.Body>
                    <Row className="g-3">
                      <Col md={6}>
                        <Form.Label>Flat Shipping ({form.currency || 'KES'})</Form.Label>
                        <Form.Control
                          type="number"
                          min="0"
                          value={form.shippingFee ?? 0}
                          onChange={(e) => setForm({ ...form, shippingFee: e.target.value })}
                        />
                      </Col>
                      <Col md={6}>
                        <Form.Label>Free Shipping Over</Form.Label>
                        <Form.Control
                          type="number"
                          min="0"
                          value={form.freeShippingThreshold ?? 0}
                          onChange={(e) =>
                            setForm({ ...form, freeShippingThreshold: e.target.value })
                          }
                        />
                      </Col>
                      <Col md={6}>
                        <Form.Label>VAT / Tax Rate (%)</Form.Label>
                        <Form.Control
                          type="number"
                          min="0"
                          value={form.taxRate ?? 16}
                          onChange={(e) => setForm({ ...form, taxRate: e.target.value })}
                        />
                      </Col>
                      <Col md={6}>
                        <Form.Label>Low Stock Alert</Form.Label>
                        <Form.Control
                          type="number"
                          min="1"
                          value={form.lowStockThreshold ?? 5}
                          onChange={(e) =>
                            setForm({ ...form, lowStockThreshold: e.target.value })
                          }
                        />
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              </Col>
            </Row>

            <div className="mt-4 d-flex justify-content-end">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={saving}
                className="d-flex align-items-center gap-2"
              >
                <Save size={18} />
                {saving ? 'Saving...' : 'Save Store Settings'}
              </Button>
            </div>
          </Form>
        )}
      </Container>
    </Fragment>
  );
}
