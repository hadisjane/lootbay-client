'use client';

import React, { useState } from 'react';
import { Form, InputNumber, Button, Card, Typography, message, Modal, Input, Row, Col } from 'antd';
import { walletService } from '@/services/walletService';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { formatCardNumber, formatExpiryDate } from '@/utils/inputFormatters';

const { Title, Paragraph } = Typography;

const WalletPage: React.FC = () => {
    const { user, fetchProfile } = useAuth();
    const router = useRouter();
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [amount, setAmount] = useState(0);
    const [form] = Form.useForm();
    const [cardForm] = Form.useForm();

    const showPaymentModal = (values: { amount: number }) => {
        setAmount(values.amount);
        setIsModalVisible(true);
    };

    const handlePayment = async () => {
        try {
            await cardForm.validateFields();
            await walletService.topUp(amount);
            message.success(`Баланс успешно пополнен на ${amount} руб.`);
            await fetchProfile();
            setIsModalVisible(false);
            router.push('/profile');
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <Title level={2}>Пополнение баланса</Title>
            <Paragraph>Текущий баланс: {user?.balance.toFixed(2)} руб.</Paragraph>
            <Card>
                <Form form={form} onFinish={showPaymentModal}>
                    <Form.Item name="amount" label="Сумма пополнения" rules={[{ required: true, message: 'Пожалуйста, введите сумму!' }, { type: 'number', min: 1, message: 'Сумма должна быть больше 0' }]}>
                        <InputNumber style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit">
                            Перейти к оплате
                        </Button>
                    </Form.Item>
                </Form>
            </Card>

            <Modal
                title={`Оплата на сумму ${amount} руб.`}
                visible={isModalVisible}
                onOk={handlePayment}
                onCancel={() => setIsModalVisible(false)}
                okText="Оплатить"
                cancelText="Отмена"
            >
                <Form form={cardForm} layout="vertical">
                    <Form.Item 
                        name="cardNumber" 
                        label="Номер карты" 
                        rules={[
                            { required: true, message: 'Введите номер карты' },
                            { pattern: /^(\d{4}\s){3}\d{4}$/, message: 'Номер карты должен состоять из 16 цифр' }
                        ]}
                    >
                        <Input 
                            placeholder="0000 0000 0000 0000" 
                            maxLength={19}
                            onChange={(e) => {
                                const { value } = e.target;
                                cardForm.setFieldsValue({ cardNumber: formatCardNumber(value) });
                            }}
                        />
                    </Form.Item>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item 
                                name="expiryDate" 
                                label="Срок действия" 
                                rules={[
                                    { required: true, message: 'Введите срок' },
                                    { pattern: /^(0[1-9]|1[0-2])\/\d{2}$/, message: 'Формат ММ/ГГ' }
                                ]}
                            >
                                <Input 
                                    placeholder="ММ/ГГ"
                                    maxLength={5}
                                    onChange={(e) => {
                                        const { value } = e.target;
                                        cardForm.setFieldsValue({ expiryDate: formatExpiryDate(value) });
                                    }}
                                />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item 
                                name="cvc" 
                                label="CVC" 
                                rules={[
                                    { required: true, message: 'Введите CVC' },
                                    { pattern: /^\d{3}$/, message: 'CVC должен состоять из 3 цифр' }
                                ]}
                            >
                                <Input placeholder="123" maxLength={3} />
                            </Form.Item>
                        </Col>
                    </Row>
                </Form>
            </Modal>
        </div>
    );
};

export default WalletPage;