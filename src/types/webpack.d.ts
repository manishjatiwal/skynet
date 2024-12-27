declare const require: {
    context(
        path: string,
        useSubdirectories?: boolean,
        regExp?: RegExp,
        mode?: string
    ): {
        keys: () => string[]
        <T>(id: string): T
    }
}
