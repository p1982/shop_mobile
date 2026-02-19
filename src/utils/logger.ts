/**
 * Logger - A wrapper around console methods that adds module-specific prefixes / Обгортка навколо методів console, яка додає префікси для конкретних модулів
 * and only logs in development mode. / та веде логування лише в режимі розробки.
 */
class Logger {
  private moduleName: string;

  constructor(moduleName: string) {
    this.moduleName = moduleName;
  }

  private formatMessage(message: string): string {
    return `[${this.moduleName}] ${message}`;
  }

  private shouldLog(): boolean {
    return __DEV__;
  }

  info(message: string, ...args: unknown[]): void {
    if (this.shouldLog()) {
      console.warn(this.formatMessage(message), ...args);
    }
  }

  warn(message: string, ...args: unknown[]): void {
    if (this.shouldLog()) {
      console.warn(this.formatMessage(message), ...args);
    }
  }

  error(message: string, ...args: unknown[]): void {
    if (this.shouldLog()) {
      console.error(this.formatMessage(message), ...args);
    }
  }

  debug(message: string, ...args: unknown[]): void {
    if (this.shouldLog()) {
      console.warn(this.formatMessage(message), ...args);
    }
  }
}

/**
 * createLogger - Factory function to create a new Logger instance for a specific module. / Фабрична функція для створення нового екземпляра Logger для конкретного модуля.
 * @param moduleName - The name of the module (e.g., 'AuthService'). / Назва модуля (наприклад, 'AuthService').
 */
export const createLogger = (moduleName: string) => new Logger(moduleName);
