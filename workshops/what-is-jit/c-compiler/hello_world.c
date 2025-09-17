// To compile this C code into machine code file:
// gcc hello_world.c -o hello_world
// 'hello_world' is the machine code (binary). To view it use xdd tool
// xxd -b hello_world
// The -b stands for binary mode. 
// It tells xxd to display each byte as a sequence of eight bits (0s and 1s) instead of its default hexadecimal format.

#include <stdio.h>

int main()
{
    printf("Hello world! I'll conquer you! \n");
    return 0;
}
