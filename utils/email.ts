export function getEmailDomain(email: string): string | null {
    const trimmed = email.trim();
    const atIndex = trimmed.lastIndexOf('@');

    if (atIndex === -1 || atIndex === trimmed.length -1) {
        return null;
    }

    return trimmed.slice(atIndex + 1);
}