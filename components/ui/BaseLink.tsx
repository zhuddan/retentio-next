import NextLink from 'next/link';

interface BaseLinkProps extends React.ComponentPropsWithoutRef<typeof NextLink> {

}

export default function BaseLink({
  prefetch=false,
  children,
  ...rest
}: BaseLinkProps) {
  return (
    <NextLink
      prefetch={prefetch}
      {...rest}
    >
      {children}
    </NextLink>
  );
}
