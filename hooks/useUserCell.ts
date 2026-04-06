import { useEffect, useState } from 'react';
import { useUser } from '../src/contexts/UserContext';

export function useUserCell() {
    const { user, hasCell: contextHasCell, loading: contextLoading } = useUser();
    const [hasCell, setHasCell] = useState<boolean | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!contextLoading) {
            setHasCell(contextHasCell);
            setLoading(false);
        }
    }, [contextHasCell, contextLoading]);

    return {
        hasCell: hasCell ?? contextHasCell,
        loading: loading || contextLoading,
        user
    };
}