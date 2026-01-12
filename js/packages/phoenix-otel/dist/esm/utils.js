export function objectAsAttributes(obj) {
    return Object.fromEntries(Object.entries(obj).filter(([_, value]) => value !== null));
}
//# sourceMappingURL=utils.js.map