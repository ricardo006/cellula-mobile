export interface Member {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    role: 'leader' | 'member' | 'trainee';
    status: 'active' | 'pending';
    joinedAt?: string;
}

export interface Meeting {
    dayOfWeek: string;
    time: string;
    address: string;
    nextDate: string;
}

export interface Cell {
    id: string;
    name: string;
    description?: string;
    leader: string;
    members: Member[];
    plan: string;
    churchId: string;
    meeting: Meeting;
    color: string;
}

export interface Plan {
    id: string;
    name: string;
    memberLimit: number;
    price: number;
    features: string[];
    highlighted?: boolean;
}

export const mockCells: Cell[] = [
    {
        id: '1',
        name: 'Célula Betel',
        description: 'Célula focada em jovens adultos e adoração profética',
        leader: 'Ana Souza',
        members: [
            { id: '101', name: 'Ana Souza', email: 'ana@igreja.com', role: 'leader', status: 'active', joinedAt: '2024-01-10' },
            { id: '102', name: 'João Lima', email: 'joao@igreja.com', role: 'member', status: 'pending', joinedAt: '2024-03-15' },
            { id: '103', name: 'Maria Clara', email: 'maria@igreja.com', role: 'member', status: 'active', joinedAt: '2024-02-01' },
            { id: '104', name: 'Rafael Torres', email: 'rafael@igreja.com', role: 'member', status: 'active', joinedAt: '2024-02-20' },
        ],
        plan: 'growth',
        churchId: 'c1',
        meeting: {
            dayOfWeek: 'Quarta',
            time: '19:30',
            address: 'Rua das Flores, 142 – Sala 3',
            nextDate: '2025-04-09',
        },
        color: '#1B3A6B',
    },
    {
        id: '2',
        name: 'Célula Efrata',
        description: 'Famílias e casais em crescimento espiritual',
        leader: 'Pedro Alves',
        members: [
            { id: '201', name: 'Pedro Alves', email: 'pedro@igreja.com', role: 'leader', status: 'active', joinedAt: '2023-11-05' },
            { id: '202', name: 'Lucas Mendes', email: 'lucas@igreja.com', role: 'member', status: 'active', joinedAt: '2024-01-22' },
            { id: '203', name: 'Carla Nunes', email: 'carla@igreja.com', role: 'member', status: 'active', joinedAt: '2024-03-10' },
        ],
        plan: 'startup',
        churchId: 'c1',
        meeting: {
            dayOfWeek: 'Sexta',
            time: '20:00',
            address: 'Av. Independência, 500 – Ap. 12',
            nextDate: '2025-04-11',
        },
        color: '#10B981',
    },
    {
        id: '3',
        name: 'Célula Sião',
        description: 'Intercessão e discipulado intensivo',
        leader: 'Tiago Ferreira',
        members: [
            { id: '301', name: 'Tiago Ferreira', email: 'tiago@igreja.com', role: 'leader', status: 'active', joinedAt: '2024-04-01' },
            { id: '302', name: 'Paula Rocha', email: 'paula@igreja.com', role: 'member', status: 'pending', joinedAt: '2024-04-03' },
        ],
        plan: 'startup',
        churchId: 'c2',
        meeting: {
            dayOfWeek: 'Terça',
            time: '19:00',
            address: 'Rua do Comércio, 88',
            nextDate: '2025-04-08',
        },
        color: '#8B5CF6',
    },
];

export const mockPlans: Plan[] = [
    {
        id: 'startup',
        name: 'Essencial',
        memberLimit: 50,
        price: 49.90,
        features: ['Até 50 membros', 'Convites por e-mail', 'Gestão de células', 'Suporte por chat'],
    },
    {
        id: 'growth',
        name: 'Pro 200',
        memberLimit: 200,
        price: 129.90,
        features: ['Até 200 membros', 'Convites por e-mail', 'Múltiplas células', 'Relatórios', 'Suporte prioritário'],
        highlighted: true,
    },
    {
        id: 'kingdom',
        name: 'Igreja Grande',
        memberLimit: 99999,
        price: 299.90,
        features: ['Membros ilimitados', 'Tudo do Pro 200', 'API de integração', 'Gerente de conta dedicado'],
    },
];