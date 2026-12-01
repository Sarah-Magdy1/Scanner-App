import { render } from '@testing-library/react-native';

import { TenantDetailsCard } from '@/components/scan/TenantDetailsCard';

const mockTenants = [
  {
    customer_id: 50534,
    mobile_number: '01066172682',
    customer_name: 'Jane Doe',
    id_number: '28203141200449',
    ownership_type_id: 2,
    ownership_type_name: 'Tenant',
    start_date: '2026-06-03',
    end_date: '2026-06-10',
  },
  {
    customer_id: 50535,
    mobile_number: '01122334455',
    customer_name: 'John Smith',
    id_number: '12345678901234',
    ownership_type_id: 2,
    ownership_type_name: 'Tenant',
    start_date: '2026-07-01',
    end_date: '2026-07-15',
  },
];

describe('TenantDetailsCard', () => {
  it('renders nothing when tenants array is empty', async () => {
    const { toJSON } = await render(<TenantDetailsCard tenants={[]} />);
    expect(toJSON()).toBeNull();
  });

  it('renders tenant count badge', async () => {
    const { getByText } = await render(<TenantDetailsCard tenants={mockTenants} />);
    expect(getByText('2 tenants')).toBeTruthy();
  });

  it('renders header label', async () => {
    const { getByText } = await render(<TenantDetailsCard tenants={mockTenants} />);
    expect(getByText('TENANT DETAILS')).toBeTruthy();
  });

  it('renders each tenant name', async () => {
    const { getByText } = await render(<TenantDetailsCard tenants={mockTenants} />);
    expect(getByText('Jane Doe')).toBeTruthy();
    expect(getByText('John Smith')).toBeTruthy();
  });

  it('renders tenant IDs', async () => {
    const { getByText } = await render(<TenantDetailsCard tenants={mockTenants} />);
    expect(getByText('TNT-50534')).toBeTruthy();
    expect(getByText('TNT-50535')).toBeTruthy();
  });
});
