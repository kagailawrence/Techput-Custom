'use client';

import { Fragment, useEffect, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { Container, Col, Row, Card, Table, Badge, Spinner, Alert } from 'react-bootstrap';
import { DollarSign, ShoppingBag, Package, Users, Plus, ArrowRight } from 'react-feather';
import { StatRightTopIcon } from "@/admin/widgets";
import { formatCurrency, formatDate, ORDER_STATUS_BADGE } from "@/admin/lib/format";

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

export default function AdminOverviewPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/admin/overview')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load dashboard overview');
        return res.json();
      })
      .then((json) => {
        if (active) {
          setData(json);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const currency = data?.meta?.currency || 'KES';
  const kpis = data?.kpis || {};

  const statCards = [
    {
      id: 1,
      title: 'Total Revenue',
      value: formatCurrency(kpis.totalRevenue || 0, currency),
      icon: <DollarSign size={18} />,
      statInfo: `<span class="text-dark me-2">${kpis.totalOrders || 0}</span> total orders`,
    },
    {
      id: 2,
      title: 'Pending Orders',
      value: String(kpis.pendingOrders || 0),
      icon: <ShoppingBag size={18} />,
      statInfo: `<span class="text-dark me-2">${data?.statusCounts?.delivered || 0}</span> delivered`,
    },
    {
      id: 3,
      title: 'Catalog Products',
      value: String(kpis.totalProducts || 0),
      icon: <Package size={18} />,
      statInfo: `<span class="text-success me-1">${kpis.inStockCount || 0}</span> in stock · <span class="text-danger">${kpis.outOfStockCount || 0}</span> out`,
    },
    {
      id: 4,
      title: 'Customers',
      value: String(kpis.totalCustomers || 0),
      icon: <Users size={18} />,
      statInfo: `<span class="text-dark me-2">${kpis.totalCategories || 0}</span> active categories`,
    },
  ];

  const categoryChartOptions = {
    chart: { type: 'bar' as const, toolbar: { show: false } },
    plotOptions: {
      bar: { borderRadius: 4, horizontal: true, barHeight: '55%' },
    },
    dataLabels: { enabled: true },
    colors: ['#624bff'],
    xaxis: {
      categories: (data?.categoryBreakdown || []).map((c) => c.title),
    },
  };

  const categoryChartSeries = [
    {
      name: 'Products',
      data: (data?.categoryBreakdown || []).map((c) => c.count),
    },
  ];

  const statusCounts = data?.statusCounts || {};
  const orderChartSeries = [
    statusCounts.delivered || 0,
    statusCounts.shipped || 0,
    statusCounts.processing || 0,
    statusCounts.pending || 0,
    statusCounts.cancelled || 0,
  ];
  const orderChartOptions = {
    chart: { type: 'donut' as const },
    labels: ['Delivered', 'Shipped', 'Processing', 'Pending', 'Cancelled'],
    colors: ['#198754', '#0dcaf0', '#624bff', '#ffc107', '#dc3545'],
    legend: { position: 'bottom' as const },
    dataLabels: { enabled: true },
  };

  return (
    <Fragment>
      <div className="bg-primary pt-10 pb-21"></div>
      <Container fluid className="mt-n22 px-6 pb-8">
        <Row>
          <Col lg={12} md={12} xs={12}>
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
              <div>
                <h3 className="mb-0 text-white">
                  {data?.meta?.name || 'Techput Solutions LTD'} — Overview
                </h3>
                <p className="text-white-50 mb-0 small">
                  Live e-commerce catalog, orders, and store performance
                </p>
              </div>
              <div className="d-flex gap-2">
                <Link href="/admin/ecommerce/orders" className="btn btn-outline-light">
                  View Orders
                </Link>
                <Link href="/admin/ecommerce/products" className="btn btn-white d-flex align-items-center gap-1">
                  <Plus size={16} /> Manage Products
                </Link>
              </div>
            </div>
          </Col>

          {loading ? (
            <Col xs={12} className="mt-6">
              <Card>
                <Card.Body className="text-center py-8">
                  <Spinner animation="border" variant="primary" />
                  <p className="mt-3 mb-0 text-muted">Loading store metrics...</p>
                </Card.Body>
              </Card>
            </Col>
          ) : error ? (
            <Col xs={12} className="mt-6">
              <Alert variant="danger">{error}</Alert>
            </Col>
          ) : (
            statCards.map((item) => (
              <Col xl={3} lg={6} md={12} xs={12} className="mt-6" key={item.id}>
                <StatRightTopIcon info={item} />
              </Col>
            ))
          )}
        </Row>

        {!loading && !error && (
          <>
            <Row className="mt-6">
              <Col xl={7} lg={12} className="mb-6 mb-xl-0">
                <Card className="h-100">
                  <Card.Header className="bg-white py-4 d-flex justify-content-between align-items-center">
                    <h4 className="mb-0">Top Categories by Product Count</h4>
                    <Link href="/admin/ecommerce/categories" className="btn btn-sm btn-outline-primary">
                      All Categories
                    </Link>
                  </Card.Header>
                  <Card.Body>
                    <Chart
                      options={categoryChartOptions}
                      series={categoryChartSeries}
                      type="bar"
                      height={300}
                    />
                  </Card.Body>
                </Card>
              </Col>
              <Col xl={5} lg={12}>
                <Card className="h-100">
                  <Card.Header className="bg-white py-4 d-flex justify-content-between align-items-center">
                    <h4 className="mb-0">Order Fulfillment Status</h4>
                    <Link href="/admin/ecommerce/orders" className="btn btn-sm btn-outline-primary">
                      Manage
                    </Link>
                  </Card.Header>
                  <Card.Body className="d-flex align-items-center justify-content-center">
                    <div style={{ width: '100%', maxWidth: 340 }}>
                      <Chart
                        options={orderChartOptions}
                        series={orderChartSeries}
                        type="donut"
                        height={300}
                      />
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>

            <Row className="mt-6">
              <Col xl={7} lg={12} className="mb-6 mb-xl-0">
                <Card className="h-100">
                  <Card.Header className="bg-white py-4 d-flex justify-content-between align-items-center">
                    <h4 className="mb-0">Recent Orders</h4>
                    <Link href="/admin/ecommerce/orders" className="text-primary fw-semibold small d-flex align-items-center gap-1">
                      View All <ArrowRight size={14} />
                    </Link>
                  </Card.Header>
                  <Table responsive className="text-nowrap mb-0 align-middle">
                    <thead className="table-light">
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Channel</th>
                        <th>Total</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(data?.recentOrders || []).map((order) => {
                        const badge = ORDER_STATUS_BADGE[order.status] || {
                          bg: 'secondary',
                          label: order.status,
                        };
                        return (
                          <tr key={order.id}>
                            <td className="fw-semibold">{order.id}</td>
                            <td>
                              <div>{order.customerName}</div>
                              <small className="text-muted">{formatDate(order.createdAt)}</small>
                            </td>
                            <td>
                              <Badge bg="light" text="dark" className="border">
                                {order.channel}
                              </Badge>
                            </td>
                            <td className="fw-semibold">
                              {formatCurrency(order.total, currency)}
                            </td>
                            <td>
                              <Badge bg={badge.bg}>{badge.label}</Badge>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </Table>
                </Card>
              </Col>

              <Col xl={5} lg={12}>
                <Card className="h-100">
                  <Card.Header className="bg-white py-4 d-flex justify-content-between align-items-center">
                    <h4 className="mb-0">Featured Catalog Items</h4>
                    <Link href="/admin/ecommerce/products" className="text-primary fw-semibold small d-flex align-items-center gap-1">
                      All Products <ArrowRight size={14} />
                    </Link>
                  </Card.Header>
                  <Table responsive className="text-nowrap mb-0 align-middle">
                    <thead className="table-light">
                      <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Stock</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(data?.topProducts || []).map((prod) => (
                        <tr key={prod.id}>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              <img
                                src={prod.imgs?.thumbnails?.[0] || '/uploads/woocommerce-placeholder.webp'}
                                alt={prod.title}
                                width={36}
                                height={36}
                                className="rounded border object-fit-cover"
                              />
                              <div className="text-truncate" style={{ maxWidth: 200 }}>
                                <div className="fw-semibold text-truncate">{prod.title}</div>
                                <small className="text-muted">{prod.category}</small>
                              </div>
                            </div>
                          </td>
                          <td>{formatCurrency(prod.discountedPrice || prod.price, currency)}</td>
                          <td>
                            <Badge bg={prod.stockStatus === 'instock' ? 'success' : 'danger'}>
                              {prod.stockStatus === 'instock' ? 'In Stock' : 'Out of Stock'}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </Card>
              </Col>
            </Row>
          </>
        )}
      </Container>
    </Fragment>
  );
}
