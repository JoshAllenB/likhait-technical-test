# syntax = docker/dockerfile:1

# Use Ruby 3.3.7
ARG RUBY_VERSION=3.3.7
FROM ruby:$RUBY_VERSION-slim

# Rails app lives here
WORKDIR /rails

# Install base packages including dos2unix for fixing line endings
RUN apt-get update -qq && \
    apt-get install --no-install-recommends -y \
    build-essential \
    ca-certificates \
    default-mysql-client \
    default-libmysqlclient-dev \
    git \
    libyaml-dev \
    dos2unix && \
    rm -rf /var/lib/apt/lists /var/cache/apt/archives

# Install application gems
COPY Gemfile Gemfile.lock ./

# Configure bundler and install gems with retry logic
RUN bundle config set --local deployment 'false' && \
    bundle config set --local path 'vendor/bundle' && \
    bundle install --jobs 4 --retry 3

# Copy application code
COPY . .

# COMPREHENSIVE LINE ENDING FIX
# Fix all Ruby files, bin files, and important config files
RUN find . -type f -name "*.rb" -exec dos2unix {} \; && \
    find . -type f -name "*.rake" -exec dos2unix {} \; && \
    find . -type f -name "*.yml" -exec dos2unix {} \; && \
    find . -type f -name "*.yaml" -exec dos2unix {} \; && \
    find . -type f -name "*.erb" -exec dos2unix {} \; && \
    find bin/ -type f -exec dos2unix {} \; && \
    find config/ -type f -name "*.rb" -exec dos2unix {} \; && \
    chmod +x bin/*

# Also fix the ruby interpreter itself if needed (this is rare)
# RUN dos2unix /usr/local/bin/ruby 2>/dev/null || true

# Precompile bootsnap code for faster boot times
RUN bundle exec bootsnap precompile --gemfile app/ lib/

# Make sure bundle bin is in PATH
ENV PATH="/rails/bin:/rails/vendor/bundle/ruby/3.3.0/bin:${PATH}"

# Entrypoint prepares the database
ENTRYPOINT ["/rails/bin/docker-entrypoint"]

# Start the server by default
EXPOSE 3000
CMD ["bundle", "exec", "rails", "server", "-b", "0.0.0.0"]