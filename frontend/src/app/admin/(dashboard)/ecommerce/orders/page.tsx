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
import { Search, Eye } from 'react-feather';
import {
  formatCurrency,
  formatDate,
  ORDER_STATUS_BADGE,
  PAYMENT_STATUS_BADGE,
} from "@/admin/lib/format";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [editStatus, setEditStatus] = useState('');
  const [editPaymentStatus, setEditPaymentStatus] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const loadOrders = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams({ status: statusFilter, q });
      const res = await fetch(`/api/admin/orders?${params.toString()}`);
      if (!res.ok) throw new Error('Failed to load orders');
      const json = await res.json();
      setOrders(json.items || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [statusFilter, q]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  const openOrderModal = (order) => {
    setSelectedOrder(order);
    setEditStatus(order.status || 'pending');
    setEditPaymentStatus(order.paymentStatus || 'pending');
    setEditNotes(order.notes || '');
  };

  const handleUpdateOrder = async (e) => {
    e.preventDefault();
    if (!selectedOrder) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/orders/${selectedOrder.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: editStatus,
          paymentStatus: editPaymentStatus,
          notes: editNotes,
        }),
      });
      if (!res.ok) throw new Error('Failed to update order');
      setSelectedOrder(null);
      await loadOrders();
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
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
              <div>
                <h3 className="mb-0 text-white">Orders & Fulfillment</h3>
                <p className="text-white-50 mb-0 small">
                  Track storefront and WhatsApp orders, payment states, and dispatch status
                </p>
              </div>
            </div>
          </Col>
        </Row>

        <Card>
          <Card.Header className="bg-white py-4">
            <Row className="g-3 align-items-center">
              <Col md={7}>
                <InputGroup>
                  <InputGroup.Text className="bg-white">
                    <Search size={16} />
                  </InputGroup.Text>
                  <Form.Control
                    type="search"
                    placeholder="Search by order ID, customer name, or phone..."
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                  />
                </InputGroup>
              </Col>
              <Col md={5}>
                <Form.Select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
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
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Channel</th>
                  <th>Payment</th>
                  <th>Total</th>
                  <th>Fulfillment</th>
                  <th className="text-end">Details</th>
                </tr>
              </thead>
              <tbody>
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center py-5 text-muted">
                      No orders found.
                    </td>
                  </tr>
                ) : (
                  orders.map((order) => {
                    const statusBadge = ORDER_STATUS_BADGE[order.status] || {
                      bg: 'secondary',
                      label: order.status,
                    };
                    const payBadge = PAYMENT_STATUS_BADGE[order.paymentStatus] || {
                      bg: 'secondary',
                      label: order.paymentStatus,
                    };
                    return (
                      <tr key={order.id}>
                        <td className="fw-semibold">{order.id}</td>
                        <td>
                          <div>{order.customerName}</div>
                          <small className="text-muted">{order.customerPhone}</small>
                        </td>
                        <td>{formatDate(order.createdAt)}</td>
                        <td>
                          <Badge bg="light" text="dark" className="border">
                            {order.channel}
                          </Badge>
                        </td>
                        <td>
                          <div>{order.paymentMethod}</div>
                          <Badge bg={payBadge.bg}>{payBadge.label}</Badge>
                        </td>
                        <td className="fw-semibold">{formatCurrency(order.total)}</td>
                        <td>
                          <Badge bg={statusBadge.bg}>{statusBadge.label}</Badge>
                        </td>
                        <td className="text-end">
                          <Button
                            size="sm"
                            variant="outline-primary"
                            onClick={() => openOrderModal(order)}
                          >
                            <Eye size={14} className="me-1" /> View
                          </Button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </Table>
          )}
        </Card>
      </Container>

      <Modal show={Boolean(selectedOrder)} onHide={() => setSelectedOrder(null)} size="lg">
        {selectedOrder && (
          <Form onSubmit={handleUpdateOrder}>
            <Modal.Header closeButton>
              <Modal.Title>Order {selectedOrder.id}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Row className="mb-4">
                <Col md={6}>
                  <h6 className="text-muted text-uppercase small">Customer</h6>
                  <div className="fw-semibold">{selectedOrder.customerName}</div>
                  <div className="small">{selectedOrder.customerPhone}</div>
                  <div className="small text-muted">{selectedOrder.customerEmail}</div>
                </Col>
                <Col md={6}>
                  <h6 className="text-muted text-uppercase small">Delivery & Payment</h6>
                  <div className="small">{selectedOrder.shippingAddress || '—'}</div>
                  <div className="small mt-1">
                    Channel: <strong>{selectedOrder.channel}</strong> · Method:{' '}
                    <strong>{selectedOrder.paymentMethod}</strong>
                  </div>
                </Col>
              </Row>

              <h6 className="text-muted text-uppercase small">Line Items</h6>
              <Table size="sm" bordered className="mb-4 align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Item</th>
                    <th>Qty</th>
                    <th>Unit Price</th>
                    <th>Line Total</th>
                  </tr>
                </thead>
                <tbody>
                  {(selectedOrder.items || []).map((item, idx) => (
                    <tr key={idx}>
                      <td>{item.title}</td>
                      <td>{item.quantity}</td>
                      <td>{formatCurrency(item.price)}</td>
                      <td>{formatCurrency(Number(item.price) * Number(item.quantity))}</td>
                    </tr>
                  ))}
                  <tr>
                    <td colSpan={3} className="text-end fw-semibold">
                      Shipping
                    </td>
                    <td>{formatCurrency(selectedOrder.shippingFee || 0)}</td>
                  </tr>
                  <tr>
                    <td colSpan={3} className="text-end fw-bold">
                      Total
                    </td>
                    <td className="fw-bold">{formatCurrency(selectedOrder.total)}</td>
                  </tr>
                </tbody>
              </Table>

              <Row className="g-3">
                <Col md={6}>
                  <Form.Label>Fulfillment Status</Form.Label>
                  <Form.Select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value)}
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </Form.Select>
                </Col>
                <Col md={6}>
                  <Form.Label>Payment Status</Form.Label>
                  <Form.Select
                    value={editPaymentStatus}
                    onChange={(e) => setEditPaymentStatus(e.target.value)}
                  >
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="refunded">Refunded</option>
                  </Form.Select>
                </Col>
                <Col xs={12}>
                  <Form.Label>Fulfillment Notes</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                  />
                </Col>
              </Row>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setSelectedOrder(null)}>
                Close
              </Button>
              <Button type="submit" variant="primary" disabled={saving}>
                {saving ? 'Updating...' : 'Update Order'}
              </Button>
            </Modal.Footer>
          </Form>
        )}
      </Modal>
    </Fragment>
  );
}
