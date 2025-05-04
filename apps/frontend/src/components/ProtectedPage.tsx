import React, { ComponentType } from 'react';
import { withAuthenticationRequired, useAuth0 } from '@auth0/auth0-react';
import NotFound from "../routes/NotFound.tsx";

type PageProps = Record<string, unknown>;

interface ProtectPageProps {
    Page: ComponentType<PageProps>;
    allowedNicknames: string[];
}

// const ProtectedPage: React.FC<ProtectPageProps> = ({ Page: page }) => {
//     const PageProtected = withAuthenticationRequired(page);
//
//     return <PageProtected />;
// };
const ProtectedPage: React.FC<ProtectPageProps> = ({ Page, allowedNicknames }) => {
    const { user } = useAuth0();

    // If there are no allowed nicknames, allow all authenticated users
    const isAuthenticated = user != null;

    // If allowedNicknames is not empty, check if the user's nickname is in the allowed list
    const isAdmin = allowedNicknames.length === 0 || allowedNicknames.includes(user?.nickname || '');

    if (!isAuthenticated || !isAdmin) {
        return <NotFound />; // or a page that says "Access Denied"
    }

    const PageProtected = withAuthenticationRequired(Page);

    return <PageProtected />;
};

export default ProtectedPage;
