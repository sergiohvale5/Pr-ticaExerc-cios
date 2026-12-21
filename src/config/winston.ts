import winston from "winston";

const { printf, timestamp, combine, colorize } = winston.format;

const formstLogger = printf(({timestamp, level, message, error}) => {
    return `[${timestamp}] ${level}: ${message} ${error instanceof Error ? `\n${error.stack}` : ""}`
})

export const logger = winston.createLogger(
    {
        level: "info",
        format: combine(
            timestamp(),
            formstLogger
        ),

        transports: [
            new winston.transports.Console(
                {
                    format: combine(
                        colorize(),
                        timestamp(),
                        formstLogger
                    )
                }
            ),

            new winston.transports.File({
                filename: "logs/error.log",
                level: "error"
            }),

            new winston.transports.File({
                filename: "logs/combined.log"
            })
        ]
    }
)