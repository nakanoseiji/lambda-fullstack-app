output "function_url" {
  description = "Lambda Function URL endpoint"
  value       = aws_lambda_function_url.this.function_url
}

output "function_arn" {
  description = "Lambda Function ARN"
  value       = aws_lambda_function.this.arn
}

output "function_name" {
  description = "Lambda Function name"
  value       = aws_lambda_function.this.function_name
}
